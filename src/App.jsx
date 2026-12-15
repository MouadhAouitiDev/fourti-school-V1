import { useEffect, useState } from 'react'
import {
  motion,
  AnimatePresence,
  MotionConfig,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react'
import { centre, sessions, sessionsNote, domains, faq } from './config.js'
import logo from './assets/logo.png'
import emblem from './assets/emblem.png'

const MODE_LABEL = { centre: 'Au centre', 'en-ligne': 'En ligne' }
const MONTHS = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.']
const EASE = [0.22, 1, 0.36, 1]

function formatDate(iso) {
  const [, m, d] = iso.split('-').map(Number)
  return { day: d, month: MONTHS[m - 1] }
}

/* ---------- Petits composants ---------- */

function ModeTag({ mode }) {
  return <span className={`mode mode--${mode}`}>{MODE_LABEL[mode]}</span>
}

function PlatformLink({ className = 'btn btn--primary', children = 'Accéder à la plateforme' }) {
  return (
    <a className={className} href={centre.platformUrl} target="_blank" rel="noopener noreferrer">
      <span>{children}</span>
    </a>
  )
}

// Fait apparaître un bloc quand il entre à l'écran
function Reveal({ children, delay = 0, y = 28, className, as = 'div' }) {
  const Tag = motion[as]
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, ease: EASE, delay }}
    >
      {children}
    </Tag>
  )
}

// Étoile à huit branches, motif des carreaux tunisiens
function Star({ className }) {
  return (
    <svg className={className} viewBox="0 0 100 100" aria-hidden="true">
      <path d="M50 0l14.6 35.4L100 50 64.6 64.6 50 100 35.4 64.6 0 50l35.4-14.6z" />
      <path d="M50 14l25.5 10.5L86 50 75.5 75.5 50 86 24.5 75.5 14 50l10.5-25.5z" opacity="0.45" />
    </svg>
  )
}

/* ---------- Barre de progression et en-tête ---------- */

function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24, restDelta: 0.001 })
  return <motion.div className="progress" style={{ scaleX }} aria-hidden="true" />
}

function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    ['#formats', 'Nos formats'],
    ['#formations', 'Formations'],
    ['#inscription', 'S’inscrire'],
    ['#contact', 'Contact'],
  ]

  return (
    <motion.header
      className={`header ${scrolled ? 'header--scrolled' : ''}`}
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: EASE }}
    >
      <div className="wrap header__inner">
        <a href="#top" className="brand" aria-label={`${centre.name}, retour en haut`}>
          <img className="brand__mark" src={emblem} alt="" width="215" height="278" />
          <span className="brand__name">
            Fourti School
            <small>Formation</small>
          </span>
        </a>
        <nav className={`nav ${open ? 'nav--open' : ''}`} aria-label="Navigation principale">
          {links.map(([href, label]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
          ))}
        </nav>
        <div className="header__actions">
          <PlatformLink className="btn btn--primary btn--small" />
          <button
            className={`menu-btn ${open ? 'menu-btn--open' : ''}`}
            aria-expanded={open}
            aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
            onClick={() => setOpen(!open)}
          >
            <span /><span /><span />
          </button>
        </div>
      </div>
    </motion.header>
  )
}

/* ---------- Accueil ---------- */

const HEADLINE = 'Formez-vous au centre ou depuis chez vous.'

function Hero() {
  const { scrollY } = useScroll()
  const starsY = useTransform(scrollY, [0, 600], [0, 120])
  const words = HEADLINE.split(' ')

  return (
    <section className="hero" id="top">
      <motion.div className="hero__stars" style={{ y: starsY }} aria-hidden="true">
        <Star className="star star--a" />
        <Star className="star star--b" />
        <Star className="star star--c" />
      </motion.div>

      <div className="wrap hero__grid">
        <div className="hero__text">
          <motion.p
            className="hero__baseline"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE, delay: 0.2 }}
          >
            {centre.baseline}
          </motion.p>

          <h1 aria-label={HEADLINE}>
            {words.map((w, i) => (
              <span className="word" key={i} aria-hidden="true">
                <motion.span
                  initial={{ y: '110%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.8, ease: EASE, delay: 0.3 + i * 0.07 }}
                >
                  {w}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            className="lead"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.85 }}
          >
            Des formations pratiques en salle, à Tunis, avec un formateur à vos côtés. Ou en ligne,
            sur notre plateforme, à votre rythme.
          </motion.p>

          <motion.div
            className="hero__ctas"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 1 }}
          >
            <a className="btn btn--secondary" href="#formations"><span>Voir les formations</span></a>
            <PlatformLink>Accéder à la plateforme en ligne</PlatformLink>
          </motion.div>
        </div>

        <motion.aside
          className="board"
          aria-labelledby="board-title"
          initial={{ opacity: 0, x: 60, rotate: 3 }}
          animate={{ opacity: 1, x: 0, rotate: 0 }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.45 }}
        >
          <div className="board__tiles" aria-hidden="true" />
          <h2 id="board-title" className="board__title">
            Prochaines sessions
            <span className="live" aria-hidden="true" />
          </h2>
          <ul className="board__list">
            {sessions.map((s, i) => {
              const { day, month } = formatDate(s.date)
              return (
                <motion.li
                  key={s.title}
                  className="board__row"
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, ease: EASE, delay: 0.9 + i * 0.12 }}
                >
                  <span className="board__date">
                    <strong>{day}</strong>
                    <span>{month}</span>
                  </span>
                  <span className="board__info">
                    <span className="board__name">{s.title}</span>
                    <span className="board__meta">
                      <ModeTag mode={s.mode} />
                      <span>{s.places} places restantes</span>
                    </span>
                  </span>
                </motion.li>
              )
            })}
          </ul>
          <a className="board__more" href="#contact">Réserver une place</a>
          {sessionsNote && <p className="board__note">{sessionsNote}</p>}
        </motion.aside>
      </div>
    </section>
  )
}

/* ---------- Formats ---------- */

function FormatBar({ delay }) {
  return (
    <motion.span
      className="format__bar"
      aria-hidden="true"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.9, ease: EASE, delay }}
    />
  )
}

function Formats() {
  return (
    <section className="section" id="formats">
      <div className="wrap">
        <Reveal as="h2" className="section__title">Deux façons d’apprendre</Reveal>
        <Reveal as="p" className="section__intro" delay={0.08}>
          Choisissez le format qui convient à votre emploi du temps. Les deux mènent au même certificat.
        </Reveal>
        <div className="formats">
          <Reveal as="article" className="format format--centre">
            <FormatBar delay={0.15} />
            <h3>Au centre, à Tunis</h3>
            <p>Pour apprendre en groupe, poser vos questions en direct et pratiquer sur place.</p>
            <ul>
              <li>Petits groupes</li>
              <li>Salles équipées d’ordinateurs</li>
              <li>Un formateur présent à chaque séance</li>
              <li>Cours en journée, le soir ou le samedi</li>
            </ul>
            <a className="btn btn--secondary" href="#contact"><span>Demander le planning</span></a>
          </Reveal>
          <Reveal as="article" className="format format--en-ligne" delay={0.12}>
            <FormatBar delay={0.3} />
            <h3>Sur la plateforme en ligne</h3>
            <p>Pour se former à son rythme, depuis un ordinateur ou un téléphone.</p>
            <ul>
              <li>Cours en vidéo disponibles à toute heure</li>
              <li>Quiz et suivi de votre progression</li>
              <li>Classes en direct avec le formateur</li>
              <li>Certificat à télécharger à la fin du cours</li>
            </ul>
            <PlatformLink className="btn btn--online">Accéder à la plateforme</PlatformLink>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ---------- Formations avec filtre animé ---------- */

function Formations() {
  const [filter, setFilter] = useState('tous')
  const options = [
    ['tous', 'Toutes'],
    ['centre', 'Au centre'],
    ['en-ligne', 'En ligne'],
  ]
  const shown = domains.filter((d) => filter === 'tous' || d.modes.includes(filter))

  return (
    <section className="section section--mist" id="formations">
      <div className="wrap">
        <div className="section__head">
          <Reveal as="h2" className="section__title">Nos domaines de formation</Reveal>
          <Reveal delay={0.1}>
            <div role="group" aria-label="Filtrer par format" className="filter">
              {options.map(([value, label]) => (
                <button
                  key={value}
                  className="filter__btn"
                  aria-pressed={filter === value}
                  onClick={() => setFilter(value)}
                >
                  {filter === value && (
                    <motion.span
                      layoutId="filter-pill"
                      className="filter__pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    />
                  )}
                  <span className="filter__label">{label}</span>
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        <motion.ul className="domains" layout aria-live="polite">
          <AnimatePresence mode="popLayout" initial={false}>
            {shown.map((d, i) => (
              <motion.li
                key={d.title}
                layout
                className="domain"
                initial={{ opacity: 0, scale: 0.94, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.4, ease: EASE, delay: i * 0.03 }}
              >
                <h3>{d.title}</h3>
                <p>{d.text}</p>
                <div className="domain__modes">
                  {d.modes.map((m) => <ModeTag key={m} mode={m} />)}
                </div>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </div>
    </section>
  )
}

/* ---------- Étapes ---------- */

function Steps() {
  const steps = [
    ['Choisissez votre formation', 'Parcourez nos domaines ou demandez conseil à notre équipe.'],
    ['Inscrivez-vous', 'En ligne sur la plateforme, ou directement à l’accueil du centre.'],
    ['Commencez à apprendre', 'Rejoignez votre groupe au centre, ou connectez-vous à vos cours en ligne.'],
  ]
  return (
    <section className="section" id="inscription">
      <div className="wrap">
        <Reveal as="h2" className="section__title">Comment s’inscrire</Reveal>
        <ol className="steps">
          {steps.map(([title, text], i) => (
            <motion.li
              key={title}
              className="step"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, ease: EASE, delay: i * 0.18 }}
            >
              <motion.span
                className="step__num"
                aria-hidden="true"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ type: 'spring', stiffness: 380, damping: 16, delay: 0.1 + i * 0.18 }}
              >
                {i + 1}
              </motion.span>
              {i < steps.length - 1 && (
                <motion.span
                  className="step__line"
                  aria-hidden="true"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, ease: EASE, delay: 0.3 + i * 0.18 }}
                />
              )}
              <h3>{title}</h3>
              <p>{text}</p>
            </motion.li>
          ))}
        </ol>
        <Reveal className="steps__cta" delay={0.2}>
          <PlatformLink>S’inscrire sur la plateforme</PlatformLink>
        </Reveal>
      </div>
    </section>
  )
}

/* ---------- FAQ en accordéon animé ---------- */

function FaqItem({ item, isOpen, onToggle, id }) {
  return (
    <div className={`faq__item ${isOpen ? 'faq__item--open' : ''}`}>
      <h3 className="faq__q">
        <button aria-expanded={isOpen} aria-controls={id} onClick={onToggle}>
          <span>{item.q}</span>
          <motion.span
            className="faq__icon"
            aria-hidden="true"
            animate={{ rotate: isOpen ? 45 : 0 }}
            transition={{ duration: 0.25 }}
          >
            +
          </motion.span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={id}
            className="faq__a"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: EASE }}
          >
            <p>{item.a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <section className="section section--mist" id="faq">
      <div className="wrap wrap--narrow">
        <Reveal as="h2" className="section__title">Questions fréquentes</Reveal>
        <Reveal className="faq" delay={0.1}>
          {faq.map((item, i) => (
            <FaqItem
              key={item.q}
              id={`faq-${i}`}
              item={item}
              isOpen={open === i}
              onToggle={() => setOpen(open === i ? -1 : i)}
            />
          ))}
        </Reveal>
      </div>
    </section>
  )
}

/* ---------- Contact ---------- */

function Contact() {
  const [status, setStatus] = useState('idle')

  async function handleSubmit(e) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)

    if (!centre.formEndpoint) {
      const body = `Nom : ${data.get('name')}\nTéléphone : ${data.get('phone')}\nFormation : ${data.get('formation')}\n\n${data.get('message')}`
      window.location.href = `mailto:${centre.email}?subject=${encodeURIComponent('Demande d’information')}&body=${encodeURIComponent(body)}`
      return
    }

    setStatus('sending')
    try {
      const res = await fetch(centre.formEndpoint, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      })
      if (!res.ok) throw new Error('send failed')
      setStatus('sent')
      form.reset()
    } catch {
      setStatus('error')
    }
  }

  return (
    <section className="section" id="contact">
      <div className="wrap contact">
        <Reveal className="contact__info">
          <h2 className="section__title">Nous contacter</h2>
          <p className="section__intro">
            Une question sur une formation, un tarif ou un niveau ? Écrivez-nous ou passez au centre.
          </p>
          <dl className="coords">
            <div><dt>Adresse</dt><dd>{centre.address}</dd></div>
            <div><dt>Horaires</dt><dd>{centre.hours}</dd></div>
            <div><dt>Téléphone</dt><dd><a href={`tel:${centre.phone.replace(/\s/g, '')}`}>{centre.phone}</a></dd></div>
            <div><dt>E-mail</dt><dd><a href={`mailto:${centre.email}`}>{centre.email}</a></dd></div>
          </dl>
        </Reveal>

        <Reveal className="form" delay={0.12}>
          <form onSubmit={handleSubmit} className="form__inner">
            <label>
              Nom et prénom
              <input name="name" required autoComplete="name" />
            </label>
            <div className="form__row">
              <label>
                E-mail
                <input name="email" type="email" required autoComplete="email" />
              </label>
              <label>
                Téléphone
                <input name="phone" type="tel" autoComplete="tel" />
              </label>
            </div>
            <label>
              Formation qui vous intéresse
              <select name="formation" defaultValue="">
                <option value="" disabled>Choisir un domaine</option>
                {domains.map((d) => <option key={d.title}>{d.title}</option>)}
                <option>Je ne sais pas encore</option>
              </select>
            </label>
            <label>
              Message
              <textarea name="message" rows="4" required />
            </label>
            <button className="btn btn--primary" type="submit" disabled={status === 'sending'}>
              <span>{status === 'sending' ? 'Envoi en cours…' : 'Envoyer le message'}</span>
            </button>
            <AnimatePresence mode="wait">
              {(status === 'sent' || status === 'error') && (
                <motion.p
                  key={status}
                  className={`form__status form__status--${status}`}
                  role="status"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                >
                  {status === 'sent'
                    ? 'Message envoyé. Nous vous recontactons rapidement.'
                    : `L’envoi a échoué. Vérifiez votre connexion ou écrivez-nous à ${centre.email}.`}
                </motion.p>
              )}
            </AnimatePresence>
          </form>
        </Reveal>
      </div>
    </section>
  )
}

/* ---------- Pied de page ---------- */

function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer__inner">
        <img className="footer__logo" src={logo} alt={centre.name} width="543" height="296" />
        <p>{centre.baseline}</p>
        <PlatformLink className="footer__link">Plateforme en ligne</PlatformLink>
        <p className="footer__copy">© {new Date().getFullYear()} {centre.name}</p>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a className="skip" href="#formats">Aller au contenu</a>
      <ScrollProgress />
      <Header />
      <main>
        <Hero />
        <Formats />
        <Formations />
        <Steps />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  )
}
