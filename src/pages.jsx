import content from './content.js'
import Slate from './Slate.jsx'
import { Fragment, useEffect, useRef, useState } from 'react'

const pageTitles = {
  about: 'About',
  admission: 'Admission',
  gallery: 'Gallery',
  contact: 'Contact',
}

function HomePage() {
  return (
    <>
      <section className="hero-section">
        <div className="hero-inner page-width">
          <div className="hero-copy">
            <h1 className="hero-title">
              <span>Ahlul</span>
              <span>Kitaab</span>
              <span className="no-wrap">Was-Sunnah</span>
            </h1>
            <p className="hero-tagline">{content.tagline}</p>
            {content.cacNumber && (
              <p className="cac-badge">
                Registered with CAC, Nigeria · No. {content.cacNumber}
              </p>
            )}
            <div className="hero-actions">
              <a className="button button-sun" href="#admission">
                Apply for admission
              </a>
              <a className="text-link" href="#contact">
                Contact us
              </a>
            </div>
          </div>
          <div className="hero-board">
            <Slate />
          </div>
        </div>
      </section>

      <MottoBand />

      <section className="studies-section">
        <div className="page-width studies-list">
          <div className="study-row">
            <SectionHeading>Islamic studies</SectionHeading>
            <p dir="rtl" lang="ar">الدراسات الإسلامية</p>
          </div>
          <div className="study-row">
            <SectionHeading>Arabic studies</SectionHeading>
            <p dir="rtl" lang="ar">الدراسات العربية</p>
          </div>
          <a className="programmes-link" href="#programmes">See our programmes</a>
        </div>
      </section>
    </>
  )
}

function MottoBand() {
  const bandRef = useRef(null)
  const [hasEntered, setHasEntered] = useState(false)
  const words = content.motto.arabic.split(' ')

  useEffect(() => {
    if (typeof window.IntersectionObserver !== 'function' || !bandRef.current) return undefined

    const observer = new window.IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setHasEntered(true)
        observer.disconnect()
      }
    }, { threshold: 0.3 })

    observer.observe(bandRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="motto-band" aria-label={content.motto.label} ref={bandRef}>
      <div className="page-width motto-inner">
        <p className={hasEntered ? 'motto-arabic is-entered' : 'motto-arabic'} dir="rtl" lang="ar">
          <span className="section-heading-highlight section-heading-highlight-green">
            {words.map((word, index) => (
              <Fragment key={`${word}-${index}`}>
                <span className="motto-word" style={{ '--word-index': index }}>
                  {word}
                </span>
                {index < words.length - 1 ? ' ' : null}
              </Fragment>
            ))}
          </span>
        </p>
        <SectionHeading as="h2" className="motto-english" highlightClass="section-heading-highlight-green">
          {content.motto.english}
        </SectionHeading>
        <p className="motto-label">{content.motto.label}</p>
      </div>
    </section>
  )
}

function SectionHeading({ as: Heading = 'h2', className = '', highlightClass = '', children }) {
  const highlightClasses = ['section-heading-highlight', highlightClass].filter(Boolean).join(' ')

  return (
    <Heading className={className}>
      <span className={highlightClasses}>{children}</span>
    </Heading>
  )
}

function PageBand({ title }) {
  return (
    <div className="page-band">
      <div className="page-width">
        <h1>{title}</h1>
      </div>
    </div>
  )
}

function AboutPage() {
  return (
    <InnerPage title={pageTitles.about}>
      {content.about.map((section) => (
        section.heading === 'Appreciation' ? (
          <AppreciationSection section={section} key={section.heading} />
        ) : section.figures ? (
          <PopulationSection section={section} key={section.heading} />
        ) : (
          <section className="content-section" key={section.heading}>
            <SectionHeading>{section.heading}</SectionHeading>
            {section.heading === 'Registration' ? (
              <p>
                {section.paragraphs[0]}
                {content.cacNumber && ` CAC Registration Number: ${content.cacNumber}`}
              </p>
            ) : (
              section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)
            )}
            {section.points && (
              <ul>
                {section.points.map((point) => <li key={point}>{point}</li>)}
              </ul>
            )}
          </section>
        )
      ))}
    </InnerPage>
  )
}

function PopulationSection({ section }) {
  return (
    <section className="content-section population-section">
      <SectionHeading>{section.heading}</SectionHeading>
      <p>{section.introduction}</p>
      <dl className="population-figures">
        {section.figures.map(({ value, label }) => (
          <div className="population-figure" key={label}>
            <dt className="population-value">{value}</dt>
            <dd className="population-label">{label}</dd>
          </div>
        ))}
      </dl>
      {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      <p className="population-closing">{section.closing}</p>
      <p className="population-note">{section.note}</p>
    </section>
  )
}

function AppreciationSection({ section }) {
  return (
    <section className="content-section appreciation-section">
      <SectionHeading>{section.heading}</SectionHeading>
      {section.introductionParagraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      <ul className="appreciation-executives">
        {section.executives.map(({ name, role }) => (
          <li key={name}>{name} ({role})</li>
        ))}
      </ul>
      {section.executiveParagraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      {section.closingParagraphs.map((paragraph, index) => (
        <p
          className={index === section.closingParagraphs.length - 1
            ? 'appreciation-closing appreciation-thanks'
            : 'appreciation-closing'}
          key={paragraph}
        >
          {paragraph}
        </p>
      ))}
    </section>
  )
}

function groupQuestionsByLevel(items) {
  return items.reduce((levels, item) => {
    let levelGroup = levels.find(({ level }) => level === item.level)
    if (!levelGroup) {
      levelGroup = { level: item.level, items: [] }
      levels.push(levelGroup)
    }
    levelGroup.items.push(item)
    return levels
  }, [])
}

function AcademicSampleGroup({ heading, images = [], items = [] }) {
  if (heading === 'Examination questions') {
    if (items.length === 0) return null

    return (
      <section className="academic-sample-group" key={heading}>
        <SectionHeading as="h3">{heading}</SectionHeading>
        <div className="question-level-list">
          {groupQuestionsByLevel(items).map(({ level, items: levelItems }) => (
            <section className="question-level" key={level}>
              <SectionHeading as="h4">{level}</SectionHeading>
              <div className="academic-sample-grid">
                {levelItems.map(({ title, file }) => {
                  if (file.toLowerCase().endsWith('.pdf')) {
                    return (
                      <a
                        className="academic-pdf-link"
                        href={file}
                        key={file}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {title}
                      </a>
                    )
                  }

                  return (
                    <figure className="academic-sample-figure" key={file}>
                      <a
                        className="academic-sample"
                        href={file}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Open full-size image: ${title}`}
                      >
                        <img src={file} alt={title} loading="lazy" />
                      </a>
                      <figcaption>{title}</figcaption>
                    </figure>
                  )
                })}
              </div>
            </section>
          ))}
        </div>
      </section>
    )
  }

  if (images.length === 0) return null

  return (
    <section className="academic-sample-group" key={heading}>
      <SectionHeading as="h3">{heading}</SectionHeading>
      <div className="academic-sample-grid">
        {images.map(({ src, alt }) => (
          <a
            className="academic-sample"
            href={src}
            key={src}
            target="_blank"
            rel="noreferrer"
            aria-label={`Open full-size image: ${alt}`}
          >
            <img src={src} alt={alt} loading="lazy" />
          </a>
        ))}
      </div>
    </section>
  )
}

function ProgrammesPage() {
  const {
    pathway,
    graduateMemorisation,
    subjects,
    subjectsNote,
    weekend,
    musaabaqah,
    academicStandards,
  } = content.programmes
  const hasAcademicSamples = academicStandards.groups.some(({ images = [], items = [] }) => (
    images.length > 0 || items.length > 0
  ))

  return (
    <InnerPage title="Programmes">
      <section className="content-section">
        <SectionHeading>Academic pathway</SectionHeading>
        <div className="pathway-groups">
          {pathway.groups.map(({ heading, description }) => (
            <div className="pathway-group" key={heading}>
              <SectionHeading as="h3">{heading}</SectionHeading>
              <p>{description}</p>
            </div>
          ))}
        </div>
        <PathwayFlow steps={pathway.steps} />
      </section>

      <section className="content-section">
        <SectionHeading>{graduateMemorisation.heading}</SectionHeading>
        <p>{graduateMemorisation.introduction}</p>
        <ol className="graduate-memorisation-list">
          {graduateMemorisation.items.map((item) => <li key={item}>{item}</li>)}
        </ol>
        <p className="graduate-memorisation-closing">{graduateMemorisation.closing}</p>
      </section>

      <section className="content-section">
        <SectionHeading>Subjects Offered</SectionHeading>
        <div className="subjects-grid">
          {subjects.map(({ heading, items }) => (
            <section className="subject-group" key={heading}>
              <SectionHeading as="h3">{heading}</SectionHeading>
              <ol>
                {items.map((item) => <li key={item}>{item}</li>)}
              </ol>
            </section>
          ))}
        </div>
        <p className="subjects-note">{subjectsNote}</p>
      </section>

      <section className="content-section">
        <SectionHeading>{weekend.heading}</SectionHeading>
        <p>{weekend.introduction}</p>
        <dl className="programme-schedule">
          {weekend.schedule.map(({ day, time }) => (
            <div key={day}>
              <dt>{day}</dt>
              <dd>{time}</dd>
            </div>
          ))}
        </dl>
        <p>{weekend.description}</p>
      </section>

      <section className="content-section">
        <SectionHeading>{musaabaqah.heading}</SectionHeading>
        {musaabaqah.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        <ul>
          {musaabaqah.objectives.map((objective) => <li key={objective}>{objective}</li>)}
        </ul>
      </section>

      <section className="content-section academic-standards">
        <SectionHeading>{academicStandards.heading}</SectionHeading>
        {hasAcademicSamples && <p>{academicStandards.description}</p>}
        {academicStandards.groups.map((group) => (
          <AcademicSampleGroup {...group} key={group.heading} />
        ))}
      </section>
    </InnerPage>
  )
}

function PathwayFlow({ steps }) {
  const flowRef = useRef(null)
  const [observerReady, setObserverReady] = useState(false)
  const [reachedSteps, setReachedSteps] = useState(() => new Set())

  useEffect(() => {
    if (typeof window.IntersectionObserver !== 'function' || !flowRef.current) return undefined

    const observer = new window.IntersectionObserver((entries) => {
      setReachedSteps((current) => {
        const next = new Set(current)
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            next.add(Number(entry.target.dataset.pathwayStep))
          }
        })
        return next
      })
    }, { rootMargin: '-48% 0px -48% 0px', threshold: 0 })

    flowRef.current.querySelectorAll('.pathway-step').forEach((step) => observer.observe(step))
    setObserverReady(true)
    return () => observer.disconnect()
  }, [])

  const furthestReached = Math.max(-1, ...reachedSteps)
  const progress = furthestReached < 0
    ? 0
    : furthestReached / Math.max(steps.length - 1, 1)

  return (
    <ol
      className={observerReady ? 'pathway-flow is-observing' : 'pathway-flow'}
      ref={flowRef}
      style={{ '--pathway-progress': progress }}
    >
      {steps.map((step, index) => (
        <li
          className={[
            'pathway-step',
            index < 2 ? 'preparatory-step' : 'primary-step',
            reachedSteps.has(index) ? 'is-reached' : '',
          ].filter(Boolean).join(' ')}
          data-pathway-step={index}
          key={step}
        >
          {step}
        </li>
      ))}
    </ol>
  )
}

function AdmissionPage() {
  const whatsappNumber = content.whatsapp.replace(/\D/g, '')

  function handleSubmit(event) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const details = [
      `Student name: ${formData.get('studentName')}`,
      `Age: ${formData.get('age')}`,
      `Parent name: ${formData.get('parentName')}`,
    ].join('\n')
    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(details)}`, '_blank', 'noopener,noreferrer')
  }

  return (
    <InnerPage title={pageTitles.admission}>
      <section className="content-section">
        <SectionHeading>{content.admission.heading}</SectionHeading>
        <p>{content.admission.introduction}</p>
        <ul>
          {content.admission.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      </section>
      <form className="admission-form" onSubmit={handleSubmit}>
        <label>
          Student name
          <input name="studentName" autoComplete="name" required />
        </label>
        <label>
          Age
          <input name="age" type="number" min="1" required />
        </label>
        <label>
          Parent name
          <input name="parentName" autoComplete="name" required />
        </label>
        <button className="button button-green" type="submit" disabled={!whatsappNumber}>
          Submit admission enquiry
        </button>
        {!whatsappNumber && (
          <p className="form-note" role="status">
            This form is unavailable until a WhatsApp number is added.
          </p>
        )}
      </form>
    </InnerPage>
  )
}

function GalleryPage() {
  return (
    <InnerPage title={pageTitles.gallery}>
      {content.photos.length === 0 ? (
        <p>Photos are coming soon, in shaa Allah.</p>
      ) : (
        <div className="gallery-grid">
          {content.photos.map((photo) => (
            <img key={photo.src} src={photo.src} alt={photo.alt} />
          ))}
        </div>
      )}
    </InnerPage>
  )
}

function ContactPage() {
  const whatsappNumber = content.whatsapp.replace(/\D/g, '')
  const support = content.contactSupport
  const [copyStatus, setCopyStatus] = useState('idle')

  async function handleCopyAccountNumber() {
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error('Clipboard API is unavailable')
      }
      await navigator.clipboard.writeText(support.accountNumber)
      setCopyStatus('copied')
    } catch (error) {
      console.error('Unable to copy account number:', error)
      setCopyStatus('error')
    }
  }

  return (
    <InnerPage title={pageTitles.contact}>
      <dl className="contact-details">
        <div>
          <dt>Address</dt>
          <dd>{content.address}</dd>
        </div>
        <div>
          <dt>Phone numbers</dt>
          <dd className="contact-links">
            {content.phones.map((phone) => (
              <a href={`tel:${phone}`} key={phone}>{phone}</a>
            ))}
          </dd>
        </div>
        <div>
          <dt>School email</dt>
          <dd className="contact-email">
            <a href={`mailto:${content.email}`}>{content.email}</a>
          </dd>
        </div>
        <div>
          <dt>Mudeer&apos;s email</dt>
          <dd className="contact-email">
            <a href={`mailto:${content.mudeerEmail}`}>{content.mudeerEmail}</a>
          </dd>
        </div>
      </dl>
      {whatsappNumber && (
        <a
          className="button button-green"
          href={`https://wa.me/${whatsappNumber}`}
          target="_blank"
          rel="noreferrer"
        >
          Chat on WhatsApp
        </a>
      )}
      <section className="content-section contact-support">
        <SectionHeading>{support.heading}</SectionHeading>
        <h3>{support.subheading}</h3>
        {support.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        <p className="contact-support-enquiries">
          <strong>{support.enquiriesLabel}</strong>{' '}
          <a href={`tel:${support.enquiriesPhone}`}>{support.enquiriesPhone}</a>
        </p>
        <div className="contact-support-finance">
          <h3>{support.financialSupportHeading}</h3>
          <dl className="contact-support-finance-details">
            <div>
              <dt>{support.accountNameLabel}</dt>
              <dd>{support.accountName}</dd>
            </div>
            <div>
              <dt>{support.bankLabel}</dt>
              <dd>{support.bank}</dd>
            </div>
            <div>
              <dt>{support.accountNumberLabel}</dt>
              <dd className="contact-support-account-number">{support.accountNumber}</dd>
            </div>
          </dl>
          <button
            className="button button-green"
            type="button"
            onClick={handleCopyAccountNumber}
            aria-live="polite"
          >
            {copyStatus === 'copied' ? support.copiedLabel : support.copyButtonLabel}
          </button>
          {copyStatus === 'error' && <p className="contact-support-copy-error" role="status">{support.copyFailure}</p>}
        </div>
      </section>
    </InnerPage>
  )
}

function InnerPage({ title, children }) {
  return (
    <>
      <PageBand title={title} />
      <main className="inner-content">
        <div className="content-column">{children}</div>
      </main>
    </>
  )
}

function Pages({ page }) {
  switch (page) {
    case 'about':
      return <AboutPage />
    case 'programmes':
      return <ProgrammesPage />
    case 'admission':
      return <AdmissionPage />
    case 'gallery':
      return <GalleryPage />
    case 'contact':
      return <ContactPage />
    default:
      return <HomePage />
  }
}

export default Pages
