import { useState, useEffect, useRef } from 'react'
import PrivacyModal from './PrivacyModal'
import './CookieBanner.css'

const ACCEPT_URL = 'https://www.pt-inicioed.site/'
const REJECT_URL = 'https://www.inicioed-pt.online/'

export default function CookieBanner() {
  const [modalOpen, setModalOpen] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    // Trigger entrada suave com delay mínimo
    const t = setTimeout(() => setMounted(true), 80)
    return () => clearTimeout(t)
  }, [])

  function handleAccept() {
    window.location.href = ACCEPT_URL
  }

  function handleReject() {
    window.location.href = REJECT_URL
  }

  return (
    <>
      <div
        className={`banner-wrapper ${mounted ? 'banner-wrapper--visible' : ''}`}
        role="dialog"
        aria-labelledby="cookie-title"
        aria-describedby="cookie-desc"
      >
        {/* Ícone topo */}
        <div className="banner-icon-wrap" aria-hidden="true">
          <div className="banner-icon-ring">
            <span className="banner-icon-emoji">🍪</span>
          </div>
        </div>

        {/* Conteúdo */}
        <div className="banner-body">
          <h1 id="cookie-title" className="banner-title">
            Preferências de Cookies
          </h1>
          <p id="cookie-desc" className="banner-desc">
            Utilizamos cookies para personalizar conteúdo, analisar tráfego e
            oferecer a melhor experiência de navegação. Escolha sua preferência.
          </p>

          {/* Separador */}
          <div className="banner-divider" aria-hidden="true">
            <span className="banner-divider__line" />
            <span className="banner-divider__dot" />
            <span className="banner-divider__line" />
          </div>

          {/* Botões de ação */}
          <div className="banner-actions">
            <button
              id="btn-accept"
              className="btn btn--accept"
              onClick={handleAccept}
            >
              <span className="btn__icon">✓</span>
              Aceitar Cookies
            </button>
            <button
              id="btn-reject"
              className="btn btn--reject"
              onClick={handleReject}
            >
              <span className="btn__icon btn__icon--x">✕</span>
              Recusar Cookies
            </button>
          </div>

          {/* Rodapé */}
          <div className="banner-footer">
            <button
              id="btn-privacy"
              className="btn-privacy"
              onClick={() => setModalOpen(true)}
              aria-haspopup="dialog"
            >
              <span className="btn-privacy__icon">📋</span>
              Políticas de Privacidade do Google
            </button>
            <p className="banner-lgpd">Em conformidade com a LGPD</p>
          </div>
        </div>
      </div>

      <PrivacyModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  )
}
