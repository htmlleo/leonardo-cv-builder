import { useEffect, useMemo, useState } from 'react'
import { ArrowRight, Check, Download, FileText, Lightbulb, Plus, Sparkles, Trash2, WandSparkles } from 'lucide-react'
import { emptyResume, type Resume } from './types'
import AcademicEditor from './AcademicEditor'
import { exportResume } from './lib/pdf'
import { makeSuggestion, reviewText } from './lib/review'
import { loadResume, saveResume } from './lib/storage'
import { validateResume } from './lib/validation'

type Section = 'personal' | 'summary' | 'experience' | 'education' | 'projects' | 'skills' | 'extras'
const sections: { id: Section; label: string; number: string }[] = [
  { id: 'personal', label: 'Contato e links', number: '01' },
  { id: 'summary', label: 'Perfil profissional', number: '02' },
  { id: 'experience', label: 'Experiência', number: '03' },
  { id: 'education', label: 'Formação', number: '04' },
  { id: 'projects', label: 'Projetos', number: '05' },
  { id: 'skills', label: 'Competências', number: '06' },
  { id: 'extras', label: 'Cursos e extras', number: '07' }
]
export default function App() {
  const [data, setData] = useState<Resume>(() => loadResume(localStorage))
  const [mode, setMode] = useState<'choice' | 'professional' | 'academic'>('choice')
  const [active, setActive] = useState<Section>('personal')
  const [notice, setNotice] = useState('')
  useEffect(() => { saveResume(localStorage, data) }, [data])
  if (mode === 'academic') return <AcademicEditor data={data} onChange={setData} onBack={() => setMode('choice')} />
  if (mode === 'choice') return <div className="app-shell"><header className="topbar"><a className="brand" href="#"><span className="brand-mark"><FileText size={20}/></span><span>LEONARDO <b>CV BUILDER</b></span></a><span className="free-pill"><Check size={14}/> 100% gratuito</span></header><main><section className="hero"><div className="eyebrow"><Sparkles size={15}/> CRIE SEU CURRÍCULO GRATUITAMENTE</div><h1>O próximo passo da sua<br/><span>trajetória começa aqui.</span></h1><p>Escolha o formato ideal para apresentar sua experiência profissional ou sua trajetória acadêmica.</p><div className="hero-meta"><span><Check size={15}/> PDF sem marca d’água</span><span><Check size={15}/> Salvamento automático local</span><span><Check size={15}/> Sem cadastro obrigatório</span></div></section><section className="choice-grid"><button className="choice-card" onClick={() => setMode('professional')}><span className="choice-icon"><FileText size={28}/></span><span className="choice-kicker">MERCADO DE TRABALHO</span><strong>Currículo profissional</strong><span>Para primeiro emprego, comércio, indústria, administrativo, tecnologia e outras áreas.</span><span className="choice-link">Criar currículo <ArrowRight size={17}/></span></button><button className="choice-card" onClick={() => setMode('academic')}><span className="choice-icon"><Lightbulb size={28}/></span><span className="choice-kicker">PESQUISA E ENSINO</span><strong>Currículo acadêmico</strong><span>Organize formação, pesquisa, publicações, projetos, eventos, orientações e produção técnica em estrutura inspirada no Lattes.</span><span className="choice-link">Criar currículo acadêmico <ArrowRight size={17}/></span></button></section></main><footer><span>© 2026 Leonardo CV Builder</span><span>Gratuito de verdade.</span></footer></div>\n  const completion = useMemo(() => {
    const fields = [data.name, data.title, data.email, data.phone, data.summary, data.experiences.some(x => x.role), data.education.some(x => x.course), data.skills, data.languages]
    return Math.round(fields.filter(Boolean).length / fields.length * 100)
  }, [data])
  const update = <K extends keyof Resume,>(key: K, value: Resume[K]) => setData(prev => ({ ...prev, [key]: value }))
  const field = (label: string, value: string, onChange: (v: string) => void, placeholder = '', multiline = false) => (
    <label className="field"><span>{label}</span>{multiline
      ? <textarea value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} rows={4} />
      : <input value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} />}</label>
  )
  const addExperience = () => update('experiences', [...data.experiences, { role: '', company: '', period: '', description: '' }])
  const addEducation = () => update('education', [...data.education, { course: '', institution: '', period: '' }])
  const addProject = () => update('projects', [...data.projects, { name: '', link: '', description: '' }])
  const activeLabel = sections.find(s => s.id === active)?.label
  const downloadPdf = () => {
    const issues = validateResume(data)
    if (issues.length) { setActive('personal'); setNotice(issues[0].message); return }
    exportResume(data)
    setNotice('PDF profissional gerado no seu dispositivo.')
  }
  const clearResume = () => {
    if (!window.confirm('Apagar todos os dados deste currículo salvos neste navegador?')) return
    setData(structuredClone(emptyResume)); setNotice('Dados do currículo apagados.')
  }
  const suggest = () => { update('summary', makeSuggestion(data.title, data.summary)); setNotice('Sugestão aplicada. Revise o texto antes de usar.') }
  const correct = () => { update('summary', reviewText(data.summary)); setNotice('Revisão básica concluída. Confira o resultado.') }
  const contactLines = [data.email, data.phone, data.city].filter(Boolean)
  const socialLinks = [data.linkedin, data.github, data.portfolio, data.otherLinks].filter(Boolean)
  if (mode === 'academic') return <AcademicEditor data={data} onChange={setData} onBack={() => setMode('choice')} />
  if (mode === 'choice') return <div className="app-shell"><header className="topbar"><a className="brand" href="#"><span className="brand-mark"><FileText size={20}/></span><span>LEONARDO <b>CV BUILDER</b></span></a><span className="free-pill"><Check size={14}/> 100% gratuito</span></header><main><section className="hero"><div className="eyebrow"><Sparkles size={15}/> CRIE SEU CURRÍCULO GRATUITAMENTE</div><h1>O próximo passo da sua<br/><span>trajetória começa aqui.</span></h1><p>Escolha o formato ideal para apresentar sua experiência profissional ou sua trajetória acadêmica.</p><div className="hero-meta"><span><Check size={15}/> PDF sem marca d’água</span><span><Check size={15}/> Salvamento automático local</span><span><Check size={15}/> Sem cadastro obrigatório</span></div></section><section className="choice-grid"><button className="choice-card" onClick={() => setMode('professional')}><span className="choice-icon"><FileText size={28}/></span><span className="choice-kicker">MERCADO DE TRABALHO</span><strong>Currículo profissional</strong><span>Para primeiro emprego, comércio, indústria, administrativo, tecnologia e outras áreas.</span><span className="choice-link">Criar currículo <ArrowRight size={17}/></span></button><button className="choice-card" onClick={() => setMode('academic')}><span className="choice-icon"><Lightbulb size={28}/></span><span className="choice-kicker">PESQUISA E ENSINO</span><strong>Currículo acadêmico</strong><span>Organize formação, pesquisa, publicações, projetos, eventos, orientações e produção técnica em estrutura inspirada no Lattes.</span><span className="choice-link">Criar currículo acadêmico <ArrowRight size={17}/></span></button></section></main><footer><span>© 2026 Leonardo CV Builder</span><span>Gratuito de verdade.</span></footer></div>
  return <div className="app-shell">
    <header className="topbar">
      <a className="brand" href="#"><span className="brand-mark"><FileText size={20}/></span><span>LEONARDO <b>CV BUILDER</b></span></a>
      <div className="top-actions"><button className="button button-quiet" onClick={() => setMode('choice')}>Tipos de currículo</button><button className="button button-quiet" onClick={clearResume}>Limpar</button><span className="free-pill"><Check size={14}/> 100% gratuito</span><button className="button button-primary" onClick={downloadPdf}><Download size={17}/> Baixar PDF</button></div>
    </header>
    <main>
      <section className="hero"><div className="eyebrow"><Sparkles size={15}/> CONSTRUA SUA APRESENTAÇÃO PROFISSIONAL</div><h1>Seu trabalho merece<br/><span>uma boa apresentação.</span></h1><p>Organize sua trajetória, destaque seus projetos e compartilhe seus links profissionais. Monte seu currículo e exporte em PDF sem pagar nada.</p><div className="hero-meta"><span><Check size={15}/> PDF sem marca d’água</span><span><Check size={15}/> Salvamento automático local</span><span><Check size={15}/> Sem cadastro obrigatório</span></div></section>
      <section className="workspace">
        <aside className="sidebar">
          <div className="progress-card"><div className="progress-heading"><span>Progresso do currículo</span><strong>{completion}%</strong></div><div className="progress-track"><i style={{ width: completion + '%' }}/></div><small>Você pode preencher as etapas na ordem que preferir.</small></div>
          <nav className="steps" aria-label="Etapas do currículo">{sections.map(s => <button key={s.id} className={active === s.id ? 'step active' : 'step'} onClick={() => { setActive(s.id); setNotice('') }}><span className="step-number">{s.number}</span><span>{s.label}</span><ArrowRight size={15}/></button>)}</nav>
          <div className="privacy-note"><span className="privacy-icon">⌑</span><div><b>Seus dados são seus</b><p>O currículo fica salvo neste navegador e não é enviado a um servidor.</p></div></div>
        </aside>
        <section className="editor-panel">
          <div className="panel-heading"><div><span className="eyebrow">EDITOR DE CURRÍCULO</span><h2>{activeLabel}</h2></div><span className="step-count">ETAPA {sections.findIndex(s => s.id === active) + 1} DE {sections.length}</span></div>
          {active === 'personal' && <>
            <div className="section-intro"><b>Como as empresas podem encontrar você?</b><p>Preencha os contatos e adicione seus perfis profissionais. Inclua apenas links que deseja compartilhar.</p></div>
            <div className="form-grid">{field('Nome completo *', data.name, v => update('name', v), 'Ex.: Maria da Silva')}{field('Cargo ou área desejada *', data.title, v => update('title', v), 'Ex.: Desenvolvedor de software')}{field('E-mail', data.email, v => update('email', v), 'voce@email.com')}{field('Telefone / WhatsApp', data.phone, v => update('phone', v), '+55 (00) 00000-0000')}{field('Cidade / Estado', data.city, v => update('city', v), 'Ex.: Umuarama - PR')}{field('LinkedIn', data.linkedin, v => update('linkedin', v), 'https://linkedin.com/in/seuperfil')}{field('GitHub', data.github, v => update('github', v), 'https://github.com/seuperfil')}{field('Portfólio / site pessoal', data.portfolio, v => update('portfolio', v), 'https://seusite.com')}{field('Outros links profissionais', data.otherLinks, v => update('otherLinks', v), 'Behance, Instagram profissional, Lattes etc.')}</div>
          </>}
          {active === 'summary' && <>{field('Apresentação profissional', data.summary, v => update('summary', v), 'Apresente sua experiência, especialidades, pontos fortes e objetivos profissionais...', true)}<div className="ai-tools"><div className="ai-copy"><span className="ai-icon"><WandSparkles size={18}/></span><div><b>Assistente de escrita</b><p>Gere uma sugestão inicial e adapte à sua experiência real.</p></div></div><div className="tool-buttons"><button className="button button-soft" onClick={suggest}><Sparkles size={15}/> Sugerir texto</button><button className="button button-outline" onClick={correct}>Revisar escrita</button></div></div><p className="disclaimer">Sugestões locais baseadas em regras de escrita; não são uma IA generativa conectada.</p></>}
          {active === 'experience' && <div className="repeat-list">{data.experiences.map((x, i) => <div className="repeat-card" key={i}><div className="repeat-title"><b>Experiência profissional {i + 1}</b>{<button className="icon-button" aria-label="Remover experiência" onClick={() => update('experiences', data.experiences.filter((_, n) => n !== i))}><Trash2 size={16}/></button>}</div><div className="form-grid">{field('Cargo / função', x.role, v => update('experiences', data.experiences.map((a,n) => n === i ? {...a, role:v} : a)), 'Ex.: Analista de suporte')}{field('Empresa', x.company, v => update('experiences', data.experiences.map((a,n) => n === i ? {...a, company:v} : a)), 'Nome da empresa')}{field('Período', x.period, v => update('experiences', data.experiences.map((a,n) => n === i ? {...a, period:v} : a)), 'Jan/2023 — atual')}{field('Responsabilidades e resultados', x.description, v => update('experiences', data.experiences.map((a,n) => n === i ? {...a, description:v} : a)), 'Descreva atividades, ferramentas utilizadas e resultados alcançados...', true)}</div></div>)}<button className="button button-outline add-button" onClick={addExperience}><Plus size={17}/> Adicionar experiência</button></div>}
          {active === 'education' && <div className="repeat-list">{data.education.map((x, i) => <div className="repeat-card" key={i}><div className="repeat-title"><b>Formação acadêmica {i + 1}</b><button className="icon-button" aria-label="Remover formação" onClick={() => update('education', data.education.filter((_, n) => n !== i))}><Trash2 size={16}/></button></div><div className="form-grid">{field('Curso / grau', x.course, v => update('education', data.education.map((a,n) => n === i ? {...a, course:v} : a)), 'Ex.: Bacharelado em Sistemas de Informação')}{field('Instituição de ensino', x.institution, v => update('education', data.education.map((a,n) => n === i ? {...a, institution:v} : a)), 'Nome da instituição')}{field('Período / conclusão', x.period, v => update('education', data.education.map((a,n) => n === i ? {...a, period:v} : a)), '2022 — 2026')}</div></div>)}<button className="button button-outline add-button" onClick={addEducation}><Plus size={17}/> Adicionar formação</button></div>}
          {active === 'projects' && <><div className="section-intro"><b>Mostre o que você sabe construir.</b><p>Projetos pessoais, acadêmicos, open source, freelas e estudos aplicados também contam.</p></div><div className="repeat-list">{data.projects.map((x, i) => <div className="repeat-card" key={i}><div className="repeat-title"><b>Projeto {i + 1}</b><button className="icon-button" aria-label="Remover projeto" onClick={() => update('projects', data.projects.filter((_, n) => n !== i))}><Trash2 size={16}/></button></div><div className="form-grid">{field('Nome do projeto', x.name, v => update('projects', data.projects.map((a,n) => n === i ? {...a, name:v} : a)), 'Ex.: Sistema de gestão')}{field('Link do projeto', x.link, v => update('projects', data.projects.map((a,n) => n === i ? {...a, link:v} : a)), 'https://github.com/seuusuario/projeto')}{field('Descrição, tecnologias e resultados', x.description, v => update('projects', data.projects.map((a,n) => n === i ? {...a, description:v} : a)), 'Qual problema resolve? O que você desenvolveu? Quais tecnologias usou?', true)}</div></div>)}<button className="button button-outline add-button" onClick={addProject}><Plus size={17}/> Adicionar projeto</button></div></>}
          {active === 'skills' && <div className="form-grid single">{field('Competências técnicas e ferramentas', data.skills, v => update('skills', v), 'Ex.: TypeScript, React, SQL, Git, Excel, atendimento...', true)}{field('Idiomas e nível', data.languages, v => update('languages', v), 'Ex.: Português (nativo); Inglês (básico)')}</div>}
          {active === 'extras' && <div className="form-grid single">{field('Cursos, certificações e licenças', data.certifications, v => update('certifications', v), 'Nome do curso ou certificado — instituição — ano...', true)}{field('Atividades, voluntariado, prêmios ou informações adicionais', data.additional, v => update('additional', v), 'Inclua somente informações relevantes para a vaga...', true)}</div>}
          {notice && <div className="notice"><Check size={16}/>{notice}</div>}
          <div className="editor-footer"><button className="button button-quiet" onClick={() => setActive(sections[Math.max(0, sections.findIndex(s => s.id === active) - 1)].id)} disabled={active === 'personal'}>Voltar</button><button className="button button-primary" onClick={() => { const next = sections[Math.min(sections.length - 1, sections.findIndex(s => s.id === active) + 1)]; setActive(next.id); setNotice('') }}>{active === 'extras' ? 'Concluir edição' : 'Próxima etapa'} <ArrowRight size={16}/></button></div>
        </section>
        <aside className="preview-panel"><div className="preview-top"><div><span className="eyebrow">DOCUMENTO EM TEMPO REAL</span><h3>Prévia do currículo</h3></div><span className="live-dot">AO VIVO</span></div>
          <div className="paper"><div className="paper-header"><h2>{data.name || 'Seu nome completo'}</h2><p>{data.title || 'Sua área profissional'}</p>{contactLines.length > 0 && <small>{contactLines.join('  •  ')}</small>}{socialLinks.length > 0 && <small className="preview-links">{socialLinks.join('  •  ')}</small>}</div>
            {data.summary && <div className="paper-section"><b>PERFIL PROFISSIONAL</b><p>{data.summary}</p></div>}
            {data.experiences.some(x => x.role || x.company) && <div className="paper-section"><b>EXPERIÊNCIA</b>{data.experiences.filter(x => x.role || x.company).map((x,i) => <p key={i}><strong>{x.role}</strong>{x.company && ' — ' + x.company}<br/>{x.period}<br/>{x.description}</p>)}</div>}
            {data.education.some(x => x.course || x.institution) && <div className="paper-section"><b>FORMAÇÃO</b>{data.education.filter(x => x.course || x.institution).map((x,i) => <p key={i}><strong>{x.course}</strong><br/>{x.institution} {x.period && ' • ' + x.period}</p>)}</div>}
            {data.projects.length > 0 && <div className="paper-section"><b>PROJETOS</b>{data.projects.filter(x => x.name || x.description).map((x,i) => <p key={i}><strong>{x.name}</strong>{x.link && ' — ' + x.link}<br/>{x.description}</p>)}</div>}
            {data.skills && <div className="paper-section"><b>COMPETÊNCIAS</b><p>{data.skills}</p></div>}
            {data.languages && <div className="paper-section"><b>IDIOMAS</b><p>{data.languages}</p></div>}
            {data.certifications && <div className="paper-section"><b>CURSOS E CERTIFICAÇÕES</b><p>{data.certifications}</p></div>}
            {data.additional && <div className="paper-section"><b>INFORMAÇÕES ADICIONAIS</b><p>{data.additional}</p></div>}
          </div>
          <button className="button button-primary preview-download" onClick={downloadPdf}><Download size={17}/> Exportar currículo em PDF</button><div className="preview-foot"><Lightbulb size={15}/> Dica: personalize o currículo para cada oportunidade e mantenha os dados verdadeiros.</div>
        </aside>
      </section>
    </main>
    <footer><span>© 2026 Leonardo Estevão Alves — CV Builder</span><span>Feito para abrir portas. <b>Gratuito de verdade.</b></span></footer>
  </div>
}
