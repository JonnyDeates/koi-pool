import { ReactNode, useEffect, useRef, useState } from 'react'
import { Dialog } from '../Modals/Dialog'
import { Tabs, tabId, tabPanelId } from '../Controls/Tabs'
import styles from './styles.module.css'

/** A paragraph, or a bulleted list when it's an array. */
export type LegalBlock = string | string[]
export type LegalSection = { title: string, body: LegalBlock[] }
export type LegalDocument = { title: string, intro: string, sections: LegalSection[] }

const Block = ({ block }: { block: LegalBlock }) => Array.isArray(block)
  ? <ul>{block.map(item => <li key={item}>{item}</li>)}</ul>
  : <p>{block}</p>

export type LegalDocumentViewProps = {
  document: LegalDocument,
  /** e.g. "December 7, 2026" */
  updated?: string,
  headingLevel?: 2 | 3
}

/** A legal document: the date, the introduction, then each section. */
export function LegalDocumentView({ document, updated, headingLevel = 3 }: LegalDocumentViewProps) {
  const Heading = `h${headingLevel}` as 'h2' | 'h3'
  return <div className={styles.Document}>
    {updated && <p className={styles.Updated}>Last updated {updated}</p>}
    <p className={styles.Intro}>{document.intro}</p>
    {document.sections.map(section => <section key={section.title}>
      <Heading>{section.title}</Heading>
      {section.body.map((block, i) => <Block key={i} block={block} />)}
    </section>)}
  </div>
}

export type LegalDialogProps = {
  open: boolean,
  terms: LegalDocument,
  privacy: LegalDocument,
  updated?: string,
  /** "I agree" */
  onAccept: () => void,
  /** "Decline" (the close button, Escape and clicking outside also decline) */
  onDecline: () => void,
  /** where the documents live, linked from the footer (default /terms and /privacy) */
  termsHref?: string,
  privacyHref?: string
}

/** The Terms & Conditions and Privacy Policy as tabs in a Dialog, with Decline / I agree. */
export function LegalDialog({ open, terms, privacy, updated, onAccept, onDecline, termsHref = '/terms', privacyHref = '/privacy' }: LegalDialogProps) {
  const [tab, setTab] = useState<'terms' | 'privacy'>('terms')
  const panelRef = useRef<HTMLDivElement>(null)
  useEffect(() => { panelRef.current?.parentElement?.scrollTo?.({ top: 0 }) }, [tab])
  const documents = { terms, privacy }

  return <Dialog open={open} onClose={onDecline} title={`${terms.title} and ${privacy.title}`} hideTitle
                 header={<Tabs label="Documents" idPrefix="legal" value={tab} onChange={setTab}
                               tabs={[{ id: 'terms', label: terms.title }, { id: 'privacy', label: privacy.title }]} />}
                 footer={<>
                   <p className={styles.FooterText}>Agreeing accepts both the {terms.title} and the {privacy.title}.
                     You can read them any time at <a href={termsHref} target="_blank" rel="noreferrer">{termsHref}</a> and <a href={privacyHref} target="_blank" rel="noreferrer">{privacyHref}</a>.</p>
                   <button type="button" className={`${styles.Button} ${styles.Secondary}`} onClick={onDecline}>Decline</button>
                   <button type="button" className={styles.Button} onClick={onAccept}>I agree</button>
                 </>}>
    <div role="tabpanel" id={tabPanelId('legal')} aria-labelledby={tabId('legal', tab)} ref={panelRef}>
      <LegalDocumentView document={documents[tab]} updated={updated} />
    </div>
  </Dialog>
}

export type LegalPageProps = {
  document: LegalDocument,
  updated?: string,
  /** the app's brand above the card, e.g. <KoiBrand … /> linking home */
  brand?: ReactNode,
  /** a line under the document, e.g. "See also our Privacy Policy." */
  footer?: ReactNode,
  /** the browser tab's title while the page is open, e.g. "Terms & Conditions | Koi Coin" */
  pageTitle?: string
}

/** A legal document as its own readable page: the brand, then the document on a card. */
export function LegalPage({ document, updated, brand, footer, pageTitle }: LegalPageProps) {
  useEffect(() => {
    if (!pageTitle) return
    const previous = window.document.title
    window.document.title = pageTitle
    window.scrollTo?.(0, 0)
    return () => { window.document.title = previous }
  }, [pageTitle])
  return <div className={styles.Page}>
    {brand && <div className={styles.PageBrand}>{brand}</div>}
    <article className={styles.Card}>
      <h1>{document.title}</h1>
      <LegalDocumentView document={document} updated={updated} headingLevel={2} />
      {footer && <p className={styles.PageFooter}>{footer}</p>}
    </article>
  </div>
}
