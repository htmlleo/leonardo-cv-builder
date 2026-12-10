import { ArrowLeft, Download, FileText, GraduationCap } from 'lucide-react'
import type { Dispatch, SetStateAction } from 'react'
import type { Resume } from './types'
import { exportAcademicResume } from './lib/academic-pdf'

type Props = { data: Resume; onChange: Dispatch<SetStateAction<Resume>>; onBack: () => void }
type AcademicKey = keyof Resume['academic']
const groups: { title: string; intro: string; fields: { key: AcademicKey; label: string; hint: string; multiline?: boolean }[] }[] = [
  { title: 'Identificação e links acadêmicos', intro: 'Dados de identificação e perfis públicos. Informe somente o que deseja divulgar.', fields: [
    { key: 'birthDate', label: 'Data de nascimento', hint: 'DD/MM/AAAA' }, { key: 'nationality', label: 'Nacionalidade', hint: 'Brasileira' },
    { key: 'address', label: 'Cidade / instituição / endereço profissional', hint: 'Cidade, estado ou instituição' }, { key: 'orcid', label: 'ORCID', hint: 'https://orcid.org/0000-0000-0000-0000' },
    { key: 'lattes', label: 'Link do Currículo Lattes oficial', hint: 'https://lattes.cnpq.br/...' }, { key: 'academicSummary', label: 'Resumo acadêmico', hint: 'Apresente sua trajetória, áreas de interesse e atuação...', multiline: true }
  ]},
  { title: 'Formação e atuação', intro: 'Registre sua formação, vínculos institucionais e linhas de pesquisa.', fields: [
    { key: 'academicEducation', label: 'Formação acadêmica / titulação', hint: 'Curso, instituição, nível, período, título de trabalho e orientador...', multiline: true },
    { key: 'academicPositions', label: 'Atuação profissional e vínculos institucionais', hint: 'Instituição, cargo/função, regime e período...', multiline: true },
    { key: 'researchLines', label: 'Áreas e linhas de pesquisa', hint: 'Áreas de conhecimento, especialidades e linhas de pesquisa...', multiline: true },
    { key: 'researchProjects', label: 'Projetos de pesquisa, extensão e desenvolvimento', hint: 'Título, descrição, instituição, equipe, financiamento e período...', multiline: true }
  ]},
  { title: 'Produção científica e participação', intro: 'Inclua referências completas e informações verificáveis. Separe cada item em uma linha.', fields: [
    { key: 'publications', label: 'Artigos publicados e trabalhos em periódicos', hint: 'Autores. Título. Periódico, volume, páginas e ano. DOI ou link...', multiline: true },
    { key: 'booksChapters', label: 'Livros e capítulos publicados', hint: 'Autores, título, editora, edição e ano...', multiline: true },
    { key: 'presentations', label: 'Trabalhos e apresentações', hint: 'Título, evento, modalidade, local e ano...', multiline: true },
    { key: 'events', label: 'Participação em congressos, seminários e eventos', hint: 'Evento, instituição, atividade e ano...', multiline: true },
    { key: 'technicalProduction', label: 'Produção técnica, softwares, patentes e materiais', hint: 'Tipo, título, registro, instituição e ano...', multiline: true }
  ]},
  { title: 'Orientações, reconhecimentos e competências', intro: 'Complete sua trajetória acadêmica com atividades complementares.', fields: [
    { key: 'orientations', label: 'Orientações e supervisões', hint: 'Trabalho, estudante, nível, instituição, situação e ano...', multiline: true },
    { key: 'committees', label: 'Bancas, comissões e atividades editoriais', hint: 'Atividade, instituição, função e ano...', multiline: true },
    { key: 'awards', label: 'Prêmios e títulos', hint: 'Nome, instituição concedente e ano...', multiline: true },
    { key: 'academicLanguages', label: 'Idiomas e proficiência', hint: 'Idioma e nível de leitura, escrita, compreensão e fala...', multiline: true },
    { key: 'academicSkills', label: 'Competências e áreas de domínio', hint: 'Métodos, técnicas, equipamentos e ferramentas...', multiline: true },
    { key: 'otherAcademic', label: 'Outras informações relevantes', hint: 'Atividades acadêmicas complementares...', multiline: true }
  ]}
]
export default function AcademicEditor({ data, onChange, onBack }: Props) {
  const update = (key: AcademicKey, value: string) => onChange(prev => ({ ...prev, academic: { ...prev.academic, [key]: value } }))
  const updatePersonal = (key: 'name' | 'email' | 'phone' | 'city', value: string) => onChange(prev => ({ ...prev, [key]: value }))
  const field = (label: string, value: string, change: (value: string) => void, placeholder: string, multiline = false) => <label className="field"><span>{label}</span>{multiline ? <textarea rows={5} value={value} onChange={e => change(e.target.value)} placeholder={placeholder}/> : <input value={value} onChange={e => change(e.target.value)} placeholder={placeholder}/>}</label>
  return <div className="app-shell academic-shell">
    <header className="topbar"><a className="brand" href="#"><span className="brand-mark"><GraduationCap size={20}/></span><span>LEONARDO <b>CV BUILDER</b></span></a><div className="top-actions"><button className="button button-quiet" onClick={onBack}><ArrowLeft size={15}/> Tipos de currículo</button><button className="button button-primary" onClick={() => exportAcademicResume(data)}><Download size={16}/> Baixar PDF acadêmico</button></div></header>
    <main><section className="hero"><div className="eyebrow"><GraduationCap size={15}/> CURRÍCULO ACADÊMICO</div><h1>Sua trajetória de pesquisa,<br/><span>ensino e produção.</span></h1><p>Organize sua vida acadêmica em seções inspiradas na estrutura do Currículo Lattes. Preencha apenas as categorias que fazem parte da sua trajetória.</p></section>
    <section className="academic-layout"><aside className="academic-aside"><b>Sobre este modelo</b><p>Este é um gerador independente de currículo acadêmico. Ele não acessa, atualiza ou substitui o sistema oficial do CNPq.</p><p>Se já possui um Currículo Lattes, você pode inserir o link público no campo correspondente.</p><button className="button button-outline" onClick={onBack}>Voltar à escolha</button></aside>
    <div className="academic-form"><div className="panel-heading"><div><span className="eyebrow">DADOS DO PESQUISADOR</span><h2>Identificação</h2></div><span className="step-count">PREENCHIMENTO LIVRE</span></div>
      <div className="form-grid">{field('Nome completo *', data.name, v => updatePersonal('name', v), 'Nome completo')}{field('E-mail', data.email, v => updatePersonal('email', v), 'voce@email.com')}{field('Telefone', data.phone, v => updatePersonal('phone', v), '(00) 00000-0000')}{field('Cidade / Estado', data.city, v => updatePersonal('city', v), 'Cidade - UF')}</div>
      {groups.map(group => <section className="academic-group" key={group.title}><div className="section-intro"><b>{group.title}</b><p>{group.intro}</p></div><div className="form-grid">{group.fields.map(item => <div className={item.multiline ? 'field-wide' : ''} key={item.key}>{field(item.label, data.academic[item.key], v => update(item.key, v), item.hint, item.multiline)}</div>)}</div></section>)}
      <div className="notice academic-notice"><FileText size={16}/> Revise nomes, datas, referências e links antes de compartilhar. Não inclua publicações ou títulos que não sejam seus.</div><div className="editor-footer"><button className="button button-outline" onClick={onBack}>Voltar</button><button className="button button-primary" onClick={() => exportAcademicResume(data)}><Download size={16}/> Exportar currículo acadêmico em PDF</button></div>
    </div></section></main><footer><span>© 2026 Leonardo CV Builder</span><span>Modelo acadêmico independente — não oficial do CNPq.</span></footer>
  </div>
}
