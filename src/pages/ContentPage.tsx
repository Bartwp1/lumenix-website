import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import BriefForm from '../components/BriefForm'
import LineReveal from '../components/LineReveal'
import Seo from '../components/Seo'
import type { PageContent } from '../content/pages'

export default function ContentPage({ page }: { page: PageContent }) {
  return (
    <>
      <Seo
        path={page.path}
        title={page.title}
        description={page.description}
        kind={page.kind}
        heading={page.h1}
        faqs={page.faqs}
      />
      <article className="content-page">
        <header className="content-hero">
          <Link to="/" className="back-link"><ArrowLeft aria-hidden="true" /> Home</Link>
          <p className="eyebrow">({page.eyebrow.toLowerCase()})</p>
          <h1><LineReveal text={page.h1} /></h1>
          <div className="direct-answer">
            <p className="eyebrow">(direct answer)</p>
            <p>{page.answer}</p>
          </div>
          <div className="article-byline">
            <span>Written and reviewed by Bartosz Pawlak</span>
            <span>Reviewed {page.reviewed}</span>
            <span>{page.kind === 'article' ? 'Evidence-led guide' : 'Lumenix service scope'}</span>
          </div>
        </header>

        <div className="content-layout">
          <aside className="content-index" aria-label="On this page">
            <p className="eyebrow">(on this page)</p>
            <ol>
              {page.sections.map((section, index) => (
                <li key={section.heading}><a href={`#section-${index + 1}`}>{section.heading}</a></li>
              ))}
              <li><a href="#faq">Frequently asked questions</a></li>
            </ol>
          </aside>

          <div className="content-body">
            {page.sections.map((section, index) => (
              <section id={`section-${index + 1}`} className="content-section" key={section.heading}>
                <p className="section-number">/{String(index + 1).padStart(2, '0')}</p>
                <h2>{section.heading}</h2>
                {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                {section.bullets && (
                  <ul className="content-list">
                    {section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
                  </ul>
                )}
                {section.table && (
                  <div className="table-scroll" role="region" aria-label={`${section.heading} table`} tabIndex={0}>
                    <table>
                      <caption className="sr-only">{section.heading}</caption>
                      <thead><tr>{section.table.headers.map((header) => <th scope="col" key={header}>{header}</th>)}</tr></thead>
                      <tbody>
                        {section.table.rows.map((row, rowIndex) => (
                          <tr key={`${row[0]}-${rowIndex}`}>{row.map((cell, cellIndex) => cellIndex === 0 ? <th scope="row" key={cell}>{cell}</th> : <td key={`${cell}-${cellIndex}`}>{cell}</td>)}</tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
                {section.note && <p className="content-note"><span>(scope note)</span>{section.note}</p>}
              </section>
            ))}

            {page.path === '/case-studies/ppe-certificate-check/' && (
              <aside className="official-reference">
                <p className="eyebrow">(official regulatory reference)</p>
                <a href="https://eur-lex.europa.eu/eli/reg/2016/425/oj" target="_blank" rel="noreferrer">
                  Regulation (EU) 2016/425 on personal protective equipment <ArrowUpRight aria-hidden="true" />
                </a>
              </aside>
            )}

            <section id="faq" className="faq-section">
              <p className="eyebrow">(questions, answered plainly)</p>
              <h2>Frequently asked questions</h2>
              <div className="faq-list">
                {page.faqs.map((faq, index) => (
                  <details key={faq.question} open={index === 0}>
                    <summary>{faq.question}<span aria-hidden="true">+</span></summary>
                    <p>{faq.answer}</p>
                  </details>
                ))}
              </div>
            </section>

            <Link to={page.related.href} className="related-link">
              <span>{page.related.label}</span>
              <strong>{page.related.title}</strong>
              <ArrowUpRight aria-hidden="true" />
            </Link>
          </div>
        </div>
      </article>
      <BriefForm />
    </>
  )
}
