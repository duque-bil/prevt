import { useEffect, useRef } from 'react'
import './PrivacyModal.css'

const SECTIONS = [
  {
    id: 'coleta',
    icon: '📌',
    title: 'Informações que o Google coleta',
    content: (
      <>
        <p>O Google coleta informações para fornecer, manter e melhorar seus serviços, incluindo:</p>
        <ul>
          <li><strong>O que você cria e fornece:</strong> Nome, e-mail, telefone, informações de pagamento, dados de perfil.</li>
          <li><strong>Conteúdo que você cria ou envia:</strong> E-mails, fotos, vídeos, documentos, planilhas, comentários.</li>
          <li><strong>Informações de dispositivos e apps:</strong> Identificadores únicos, tipo de navegador, configurações, sistema operacional.</li>
          <li><strong>Dados de rede móvel:</strong> Operadora, número de telefone, versão do app, endereço IP, relatórios de falhas.</li>
          <li><strong>Dados de atividade:</strong> Termos de pesquisa, vídeos assistidos, interações com anúncios, dados de voz/áudio.</li>
          <li><strong>Atividade de compras:</strong> Pessoas com quem você se comunica, atividade em sites/apps de terceiros.</li>
          <li><strong>Informações de localização:</strong> GPS, dados de sensores, endereço IP, pontos de acesso Wi-Fi, torres de celular, dispositivos Bluetooth.</li>
        </ul>
      </>
    )
  },
  {
    id: 'motivos',
    icon: '🎯',
    title: 'Por que o Google coleta dados',
    content: (
      <ul>
        <li><strong>Fornecer e manter os serviços:</strong> Processar pesquisas, sugerir destinatários, solucionar problemas.</li>
        <li><strong>Desenvolver novos serviços e recursos:</strong> Criar tecnologias inovadoras para melhorar sua experiência.</li>
        <li><strong>Personalizar conteúdo e anúncios:</strong> Oferecer recomendações relevantes (você pode controlar isso nas configurações).</li>
        <li><strong>Medir desempenho:</strong> Analisar como os serviços estão funcionando.</li>
        <li><strong>Comunicar com você:</strong> Enviar notificações de segurança e atualizações importantes.</li>
        <li><strong>Proteger o Google e os usuários:</strong> Detectar, prevenir e responder a fraudes, abusos e riscos de segurança.</li>
      </ul>
    )
  },
  {
    id: 'principios',
    icon: '🔒',
    title: 'Princípios de Privacidade do Google',
    content: (
      <ul>
        <li><strong>Nunca vendemos suas informações pessoais</strong> — proibido até mesmo para publicidade.</li>
        <li><strong>Somos transparentes</strong> sobre os dados coletados e por quê.</li>
        <li><strong>Você controla suas informações</strong> — revisar, transferir e excluir dados pela sua Conta do Google.</li>
        <li><strong>Minimizamos o uso de dados</strong> — nunca usamos conteúdo do Drive/Gmail/Fotos para anúncios.</li>
        <li><strong>Não usamos informações sensíveis</strong> (saúde, raça, religião, orientação sexual) para personalizar anúncios.</li>
        <li><strong>Segurança por padrão</strong> — infraestrutura avançada para proteger suas informações.</li>
      </ul>
    )
  },
  {
    id: 'controles',
    icon: '⚙️',
    title: 'Seus Controles de Privacidade',
    content: (
      <ul>
        <li><strong>Minha Central de Anúncios:</strong> Gerencie como os anúncios são personalizados.</li>
        <li><strong>Conta do Google:</strong> Revise e controle suas configurações de privacidade.</li>
        <li><strong>Verificação de Privacidade:</strong> Guia passo a passo para ajustar suas preferências.</li>
        <li><strong>Google Takeout:</strong> Baixe seus dados a qualquer momento.</li>
        <li><strong>Exclusão automática:</strong> Configure para excluir automaticamente o histórico de atividades.</li>
        <li><strong>Controles de localização:</strong> Pause ou exclua seu histórico de localização.</li>
      </ul>
    )
  },
  {
    id: 'cookies',
    icon: '🍪',
    title: 'Cookies e Tecnologias Similares',
    content: (
      <p>O Google usa cookies para autenticação, segurança, preferências, análises e publicidade. Você pode gerenciar cookies pelas configurações do seu navegador, configurações de anúncios do Google e plataformas de gerenciamento de consentimento.</p>
    )
  },
  {
    id: 'compartilhamento',
    icon: '🤝',
    title: 'Compartilhamento de Informações',
    content: (
      <p>O Google compartilha informações com seu consentimento, com administradores de domínio, para processamento externo (seguindo rigorosos padrões de segurança), por motivos legais (quando exigido por lei) e com afiliados e parceiros (sem identificá-lo pessoalmente).</p>
    )
  },
  {
    id: 'retencao',
    icon: '🗑️',
    title: 'Retenção e Exclusão de Dados',
    content: (
      <p>Os dados são mantidos pelo tempo necessário para os fins descritos. Você pode excluir conteúdo, atividades ou sua conta a qualquer momento. Alguns dados podem ser retidos por motivos de segurança e conformidade legal.</p>
    )
  },
  {
    id: 'seguranca',
    icon: '🔐',
    title: 'Medidas de Segurança',
    content: (
      <p>O Google utiliza criptografia (HTTPS e dados em repouso), data centers seguros, controles de acesso rigorosos e equipes especializadas em segurança para proteger suas informações.</p>
    )
  },
  {
    id: 'conformidade',
    icon: '🌍',
    title: 'Conformidade Global',
    content: (
      <>
        <p>O Google cumpre as leis de privacidade globais, incluindo:</p>
        <ul>
          <li><strong>GDPR</strong> — Regulamento Geral de Proteção de Dados (União Europeia)</li>
          <li><strong>CCPA</strong> — Lei de Privacidade do Consumidor da Califórnia</li>
          <li><strong>LGPD</strong> — Lei Geral de Proteção de Dados (Brasil)</li>
        </ul>
      </>
    )
  },
  {
    id: 'contato',
    icon: '📞',
    title: 'Contato',
    content: (
      <>
        <p>
          <strong>Google LLC</strong><br />
          1600 Amphitheatre Parkway<br />
          Mountain View, CA 94043, EUA<br />
          Encarregado de Proteção de Dados disponível — formulários online para solicitações de privacidade.
        </p>
        <p className="modal-policy-link">
          Para mais informações, visite{' '}
          <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">
            policies.google.com/privacy
          </a>
        </p>
      </>
    )
  }
]

export default function PrivacyModal({ open, onClose }) {
  const dialogRef = useRef(null)
  const firstFocusRef = useRef(null)

  // Focus trap e tecla ESC
  useEffect(() => {
    if (!open) return

    const prevFocus = document.activeElement
    firstFocusRef.current?.focus()

    function onKeyDown(e) {
      if (e.key === 'Escape') onClose()
    }

    document.addEventListener('keydown', onKeyDown)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
      prevFocus?.focus()
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
    >
      <div
        ref={dialogRef}
        className="modal-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        {/* Header fixo */}
        <div className="modal-header">
          <div className="modal-header__left">
            <span className="modal-header__icon" aria-hidden="true">📋</span>
            <div>
              <h2 id="modal-title" className="modal-title">
                Políticas de Privacidade do Google
              </h2>
              <p className="modal-subtitle">
                Vigência: 1º jul. 2025 &nbsp;·&nbsp; Última atualização: 1º jun. 2025
              </p>
            </div>
          </div>
          <button
            ref={firstFocusRef}
            id="btn-close-modal"
            className="modal-close"
            onClick={onClose}
            aria-label="Fechar modal"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
              <path d="M1 1L17 17M17 1L1 17" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"/>
            </svg>
          </button>
        </div>

        {/* Conteúdo scrollável */}
        <div className="modal-body">
          {SECTIONS.map((section) => (
            <section key={section.id} className="modal-section">
              <h3 className="modal-section__title">
                <span className="modal-section__icon" aria-hidden="true">{section.icon}</span>
                {section.title}
              </h3>
              <div className="modal-section__content">
                {section.content}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  )
}
