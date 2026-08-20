import { useState, type FormEvent } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  BookOpen,
  CalendarDays,
  Check,
  Clock3,
  CreditCard,
  FileText,
  GraduationCap,
  Landmark,
  LockKeyhole,
  MapPin,
  Menu,
  MoveRight,
  PlayCircle,
  ShieldCheck,
  Sparkles,
  UsersRound,
  X,
} from 'lucide-react';
import { Link, Route, Switch, useLocation } from 'wouter';
import courseVideo from '@assets/videofluoro_editado_sem_audio_sem_faixa_v2.mp4';
import professorPhoto from '@assets/Cris_Rangel_1786899969661.jpg';

type PaymentMethod = 'pix' | 'card';

const learningItems = [
  ['01', 'Quando indicar o exame', 'Entenda onde a videofluoroscopia responde perguntas clínicas relevantes.'],
  ['02', 'Contraindicações e limites', 'Reconheça quando o exame não é a melhor escolha para o paciente.'],
  ['03', 'Estruturas anatômicas', 'Observe as estruturas que sustentam uma leitura funcional da imagem.'],
  ['04', 'Interpretação de achados', 'Conecte o que aparece na tela com hipóteses e condutas.'],
  ['05', 'Leitura crítica de laudos', 'Avalie laudos com olhar clínico, fazendo as perguntas certas.'],
  ['06', 'Decisões clínicas seguras', 'Transforme achados em estratégias terapêuticas baseadas em evidências.'],
  ['07', 'Acompanhamento da evolução', 'Use o exame para acompanhar mudanças e reorientar o cuidado.'],
  ['08', 'Raciocínio com casos reais', 'Discuta situações práticas e construa caminhos possíveis.'],
];

const programItems = [
  ['01', 'O exame como ferramenta clínica', 'Indicações, contraindicações e o que a imagem pode — e não pode — responder.'],
  ['02', 'Anatomia em movimento', 'Estruturas anatômicas e sua participação no processo da deglutição.'],
  ['03', 'Da imagem ao achado', 'Como organizar a observação e interpretar os principais achados videofluoroscópicos.'],
  ['04', 'Laudos que ajudam a decidir', 'Leitura crítica, perguntas essenciais e diálogo entre exame e prática clínica.'],
  ['05', 'Decisão baseada em evidências', 'Discussão de casos para pensar condutas mais seguras e acompanhar evolução.'],
];

function Brand() {
  return (
    <Link href="/" className="brand focus-ring" data-testid="link-brand">
      <span className="brand-mark" aria-hidden="true">PR</span>
      <span className="brand-copy">
        <span className="brand-name">Primoris Rangel</span>
        <span className="brand-sub">Instituto de Ensino</span>
      </span>
    </Link>
  );
}

function LandingNav() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <header className="container-wide site-nav">
      <Brand />
      <nav className={`nav-links ${open ? 'mobile-open' : ''}`} aria-label="Navegação principal">
        <a href="#sobre" className="nav-link focus-ring" onClick={close} data-testid="link-about">O curso</a>
        <a href="#conteudo" className="nav-link focus-ring" onClick={close} data-testid="link-content">Conteúdo</a>
        <a href="#professora" className="nav-link focus-ring" onClick={close} data-testid="link-professor">Professora</a>
        <a href="#informacoes" className="nav-link focus-ring" onClick={close} data-testid="link-information">Informações</a>
      </nav>
      <Link href="/checkout" className="nav-cta focus-ring" data-testid="link-nav-checkout">Quero me inscrever <ArrowRight size={14} /></Link>
      <button className="mobile-menu focus-ring" aria-label={open ? 'Fechar menu' : 'Abrir menu'} onClick={() => setOpen(!open)} data-testid="button-mobile-menu">
        {open ? <X size={21} /> : <Menu size={21} />}
      </button>
    </header>
  );
}

function LandingPage() {
  return (
    <main className="site-shell">
      <div className="announcement">
        <div className="container-wide announcement-inner">
          <span className="announcement-dot" />
          <span>Inscrições abertas · 1º lote até 15/08/2026</span>
        </div>
      </div>
      <LandingNav />

      <section className="hero texture" id="sobre">
        <div className="container-wide hero-grid">
          <div className="hero-copy-column">
            <div className="eyebrow"><span className="eyebrow-line" /> Curso de atualização presencial</div>
            <h1 className="hero-title">Da imagem à <em>decisão clínica.</em></h1>
            <p className="hero-copy">
              Aprenda a raciocinar a partir da videofluoroscopia da deglutição para conduzir escolhas mais seguras, mais claras e baseadas em evidências.
            </p>
            <div className="hero-actions">
              <Link href="/checkout" className="button-primary focus-ring" data-testid="link-hero-checkout">Garantir minha vaga <MoveRight size={17} /></Link>
              <a href="#conteudo" className="button-ghost focus-ring" data-testid="link-hero-content"><PlayCircle size={16} /> Ver o que você vai aprender</a>
            </div>
            <div className="hero-note"><ShieldCheck size={15} /><span>Para fonoaudiólogos e estudantes que querem decidir melhor na prática.</span></div>
          </div>
          <div className="hero-visual">
            <div className="clinical-visual">
              <video className="clinical-video" src={courseVideo} autoPlay muted loop playsInline aria-label="Vídeo de videofluoroscopia da deglutição" />
              <div className="clinical-video-shade" />
              <div className="clinical-visual-top">
                <span className="clinical-label">Leitura clínica</span>
                <span className="clinical-status"><i /> 12 horas</span>
              </div>
              <div className="clinical-video-caption">
                <span>Videofluoroscopia da deglutição</span>
                <strong>Da imagem à tomada de decisão</strong>
              </div>
            </div>
            <div className="hero-date-card">
              <div className="date-label">Reserve na agenda</div>
              <div className="date-big">12<br />set.</div>
              <div className="date-sub">Sábado · 2026<br />8h às 18h</div>
            </div>
            <div className="hero-info-pill">
              <span className="pill-icon"><MapPin size={15} /></span>
              <span className="pill-copy"><strong>Macaé / RJ</strong>Curso presencial · 12 horas</span>
            </div>
          </div>
        </div>
      </section>

      <section className="signal-strip" aria-label="Resumo do curso">
        <div className="container-wide signal-grid">
          <div className="signal-item"><CalendarDays className="signal-icon" size={20} /><span>12 de setembro<br />de 2026</span></div>
          <div className="signal-item"><Clock3 className="signal-icon" size={20} /><span>10h presenciais<br />+ 2h assíncronas</span></div>
          <div className="signal-item"><MapPin className="signal-icon" size={20} /><span>Curso presencial<br />em Macaé / RJ</span></div>
          <div className="signal-item"><UsersRound className="signal-icon" size={20} /><span>Vagas<br />limitadas</span></div>
        </div>
      </section>

      <section className="section learn-section" id="conteudo">
        <div className="container-wide">
          <div className="learn-header">
            <div>
              <div className="section-kicker">O que muda na sua prática</div>
              <h2 className="section-title">Você não precisa de mais uma aula sobre o exame.</h2>
            </div>
            <p className="section-lead">Precisa aprender a fazer perguntas melhores, interpretar o que vê e sustentar uma decisão clínica com mais segurança. É esse o percurso que vamos construir juntos.</p>
          </div>
          <div className="learn-grid">
            <div className="learn-list">
              {learningItems.map(([number, title, description]) => (
                <article className="learn-item" key={number} data-testid={`card-learning-${number}`}>
                  <span className="learn-number">{number}</span>
                  <div><h3>{title}</h3><p>{description}</p></div>
                </article>
              ))}
            </div>
            <aside className="learn-aside">
              <div><div className="aside-tag">Um olhar diferente</div><h3>O exame deixa de ser um fim. Vira parte do raciocínio.</h3><p>Uma formação para quem já solicita — ou quer começar a solicitar — a videofluoroscopia com intencionalidade clínica.</p></div>
              <BadgeCheck size={28} color="hsl(var(--accent))" />
            </aside>
          </div>
        </div>
      </section>

      <section className="notice-section">
        <div className="container-wide notice">
          <div className="notice-icon"><ShieldCheck size={22} /></div>
          <div><h3>Uma formação sobre decisão, não sobre operação.</h3><p><strong>Importante:</strong> este curso não ensina a realizar a videofluoroscopia da deglutição nem a elaborar laudos. O foco é compreender os achados e utilizá-los na tomada de decisão clínica.</p></div>
          <div className="notice-rule" />
        </div>
      </section>

      <section className="section program-section">
        <div className="container-wide program-grid">
          <div className="program-intro">
            <div className="section-kicker">O percurso do dia</div>
            <h2 className="section-title">Um sábado para organizar o olhar.</h2>
            <p className="section-lead">Conteúdo direto, discussão de casos clínicos reais e espaço para transformar dúvida em critério.</p>
            <div className="program-meta"><BookOpen size={14} /> Biblioteca científica comentada</div>
          </div>
          <div className="timeline">
            {programItems.map(([number, title, description]) => (
              <article className="timeline-row" key={number} data-testid={`row-program-${number}`}>
                <span className="timeline-index">{number}</span><div><h3>{title}</h3><p>{description}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section professor-section" id="professora">
        <div className="container-wide professor-grid">
          <div className="professor-copy">
            <div className="section-kicker">A professora</div>
            <h2 className="section-title">Com quem você vai aprender</h2>
            <p className="section-lead professor-intro"><strong>Cristiane Rangel</strong><br />Fonoaudióloga · CRFa 1-10759</p>
            <ul className="professor-bio-list">
              <li><BadgeCheck size={16} /><span>Fonoaudióloga do Serviço de Videofluoroscopia da Deglutição da UNICOR — Centro Neurocardiológico, em Macaé.</span></li>
              <li><BadgeCheck size={16} /><span>Capacitação em Videofluoroscopia da Deglutição pelo Laboratório de Motilidade Digestiva da UFRJ.</span></li>
              <li><BadgeCheck size={16} /><span>Atualização em Videofluoroscopia da Deglutição pelo Instituto Brasileiro de Disfagia.</span></li>
              <li><BadgeCheck size={16} /><span>Habilitada no método ASPEKT-C de avaliação videofluoroscópica da deglutição.</span></li>
              <li><BadgeCheck size={16} /><span>Pesquisadora do Núcleo de Estudo em Deglutição e Disfagia — UFF.</span></li>
              <li><BadgeCheck size={16} /><span>Mestre em Ambiente, Sociedade e Desenvolvimento pela UFRJ.</span></li>
            </ul>
          </div>
          <div className="professor-profile" aria-label="Perfil da professora Cristiane Rangel">
            <img className="professor-profile-photo" src={professorPhoto} alt="Cristiane Rangel" />
            <div className="professor-profile-top"><span>PR</span><span>Instituto de Ensino</span></div>
            <div className="professor-profile-name">Cris<br /><em>Rangel</em></div>
            <div className="professor-profile-line" />
            <div className="professor-profile-bottom"><BadgeCheck size={16} /> Fonoaudiologia clínica</div>
          </div>
        </div>
      </section>

      <section className="section details-section" id="informacoes">
        <div className="container-wide details-grid">
          <div className="details-card">
            <div className="section-kicker">Programe-se</div>
            <h3>Informações da formação</h3>
            <div className="detail-row"><CalendarDays size={19} /><div><span>Data</span><strong>12 de setembro de 2026 · sábado</strong></div></div>
            <div className="detail-row"><Clock3 size={19} /><div><span>Horário e duração</span><strong>8h às 18h · 12 horas de curso</strong></div></div>
            <div className="detail-row"><MapPin size={19} /><div><span>Formato</span><strong>Presencial em Macaé / RJ</strong></div></div>
            <div className="detail-row"><GraduationCap size={19} /><div><span>Inclui</span><strong>10h presenciais + 2h assíncronas · certificado de 12 horas</strong></div></div>
          </div>
          <div className="price-card">
            <h3>Investimento · primeiro lote</h3>
            <div className="price-label">Até 15 de agosto de 2026</div>
            <div className="price-value"><small>R$</small> 397<span style={{ fontSize: '1.35rem' }}>,00</span></div>
            <div className="price-deadline">Vagas limitadas</div>
            <div className="price-old">Valor regular: R$ 497,00</div>
            <Link href="/checkout" className="button-primary focus-ring" data-testid="link-price-checkout">Quero garantir minha vaga <ArrowRight size={16} /></Link>
            <div className="price-foot">Condições especiais para estudantes de graduação e pós-graduação.</div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container-wide footer-inner">
          <Brand />
          <div className="footer-note">Videofluoroscopia da Deglutição<br />Da imagem à tomada de decisão clínica.</div>
        </div>
      </footer>
    </main>
  );
}

function CheckoutPage() {
  const [, setLocation] = useLocation();
  const [method, setMethod] = useState<PaymentMethod>('pix');
  const [form, setForm] = useState({ name: '', email: '', phone: '', document: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const update = (field: keyof typeof form, value: string) => setForm((current) => ({ ...current, [field]: value }));
  const submit = (event: FormEvent) => {
    event.preventDefault();
    const next: Record<string, string> = {};
    if (!form.name.trim()) next.name = 'Informe seu nome completo.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'Informe um e-mail válido.';
    if (!form.phone.trim()) next.phone = 'Informe seu telefone.';
    if (!form.document.trim()) next.document = 'Informe seu CPF.';
    setErrors(next);
    if (Object.keys(next).length === 0) setLocation('/sucesso');
  };
  return (
    <main className="checkout-page">
      <header className="checkout-header">
        <div className="container-wide checkout-header-inner"><Brand /><Link href="/" className="back-link focus-ring" data-testid="link-back-home"><ArrowLeft size={15} /> Voltar para o curso</Link></div>
      </header>
      <section className="checkout-main">
        <div className="container-wide">
          <div className="checkout-heading"><div className="section-kicker">Inscrição · passo único</div><h1 className="section-title">Sua vaga começa aqui.</h1><p className="section-lead">Preencha seus dados para deixar a inscrição encaminhada. Os links de pagamento serão enviados em breve pela equipe do Instituto.</p></div>
          <div className="checkout-layout">
            <form className="form-card" onSubmit={submit} noValidate>
              <h2>Dados do participante</h2><p className="form-subtitle">Usaremos estas informações apenas para confirmar sua inscrição e enviar os próximos passos.</p>
              <div className="field-grid">
                {([
                  ['name', 'Nome completo', 'Como devemos chamar você?', 'text'],
                  ['email', 'E-mail', 'voce@exemplo.com', 'email'],
                  ['phone', 'Telefone / WhatsApp', '(22) 00000-0000', 'tel'],
                  ['document', 'CPF', '000.000.000-00', 'text'],
                ] as const).map(([field, label, placeholder, type]) => (
                  <div className="field" key={field}><label htmlFor={field}>{label}</label><input id={field} type={type} placeholder={placeholder} value={form[field]} onChange={(event) => update(field, event.target.value)} aria-invalid={Boolean(errors[field])} className="focus-ring" data-testid={`input-${field}`} />{errors[field] && <span className="field-error" data-testid={`error-${field}`}>{errors[field]}</span>}</div>
                ))}
              </div>
              <div className="payment-title">Escolha como prefere pagar</div>
              <div className="payment-options">
                <button type="button" className={`payment-option focus-ring ${method === 'pix' ? 'selected' : ''}`} onClick={() => setMethod('pix')} aria-pressed={method === 'pix'} data-testid="button-payment-pix"><Landmark size={19} /><span>Pix<small>Link em breve</small></span></button>
                <button type="button" className={`payment-option focus-ring ${method === 'card' ? 'selected' : ''}`} onClick={() => setMethod('card')} aria-pressed={method === 'card'} data-testid="button-payment-card"><CreditCard size={19} /><span>Cartão de crédito<small>Link em breve</small></span></button>
              </div>
              <div className="payment-placeholder"><strong>{method === 'pix' ? 'Pagamento por Pix' : 'Pagamento por cartão'}</strong>O link de pagamento será adicionado aqui assim que for disponibilizado pelo cliente. Esta é uma demonstração local — nenhum pagamento é processado nesta página.</div>
              <div className="form-actions"><button type="submit" className="button-primary focus-ring" data-testid="button-submit-registration">Continuar inscrição <ArrowRight size={16} /></button></div>
            </form>
            <aside className="order-card">
              <div className="limited"><Sparkles size={12} /> 1º lote disponível até 15/08/2026</div>
              <div className="order-label">Resumo da inscrição</div>
              <h2 className="order-title">Videofluoroscopia da Deglutição</h2>
              <div className="order-line"><span>Data</span><strong>12/09/2026</strong></div>
              <div className="order-line"><span>Formato</span><strong>Presencial · Macaé/RJ</strong></div>
              <div className="order-line"><span>Carga horária</span><strong>12 horas</strong></div>
              <div className="order-total"><span>Total do 1º lote</span><strong>R$ 397,00</strong></div>
              <div className="trust-note"><LockKeyhole size={15} /><span>Seus dados ficam apenas nesta demonstração local. A página não solicita credenciais e não processa pagamentos.</span></div>
            </aside>
          </div>
        </div>
      </section>
    </main>
  );
}

function SuccessPage() {
  return (
    <main className="success-page">
      <div className="success-wrap">
        <div className="success-card">
          <div className="success-mark"><Check size={30} strokeWidth={2.5} /></div>
          <div className="section-kicker">Inscrição encaminhada</div>
          <h1 className="section-title">Até breve, nos vemos em Macaé.</h1>
          <p>Seus dados foram registrados nesta demonstração. A equipe da Primoris Rangel Instituto de Ensino entrará em contato com os próximos passos e o link de pagamento.</p>
          <div className="success-detail"><div><span>Curso</span><strong>Videofluoroscopia da Deglutição</strong></div><div><span>Data</span><strong>12 set. 2026</strong></div></div>
          <Link href="/" className="button-primary focus-ring" data-testid="link-success-home">Voltar para a página do curso <ArrowRight size={16} /></Link>
        </div>
      </div>
    </main>
  );
}

function NotFoundPage() {
  return <main className="success-page"><div className="success-wrap"><div className="success-card"><div className="success-mark"><FileText size={28} /></div><div className="section-kicker">Página não encontrada</div><h1 className="section-title">Este caminho não existe.</h1><p>Volte para a página do curso para conhecer a formação.</p><Link href="/" className="button-primary focus-ring" data-testid="link-not-found-home">Ir para o curso <ArrowRight size={16} /></Link></div></div></main>;
}

function App() {
  return <Switch><Route path="/" component={LandingPage} /><Route path="/checkout" component={CheckoutPage} /><Route path="/sucesso" component={SuccessPage} /><Route component={NotFoundPage} /></Switch>;
}

export default App;