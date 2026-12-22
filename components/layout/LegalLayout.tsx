'use client'

import { useI18n } from '@/lib/i18n'
import { EMAIL, MAILTO } from '@/lib/site'
import Reveal from '@/components/ui/Reveal'

interface LegalLayoutProps {
  kicker: string
  title: string
  desc: string
  effectiveDate: string
  children: React.ReactNode
}

export default function LegalLayout({ kicker, title, desc, effectiveDate, children }: LegalLayoutProps) {
  const { t } = useI18n()

  return (
    <>
      <header className="surface-violet">
        <div className="max-w-[820px] mx-auto px-6 pt-32 pb-12 md:pt-40 md:pb-16">
          <Reveal>
            <span className="tag">{kicker}</span>
            <h1 className="display mt-6 text-[36px] md:text-[52px] text-white">{title}</h1>
            <p className="mt-4 text-[16px] text-white">{desc}</p>
          </Reveal>
        </div>
      </header>

      <div className="max-w-[820px] mx-auto px-6 pt-10 pb-24 md:pb-32">
        <dl className="flex flex-wrap gap-x-8 gap-y-2 text-[14px] text-text-2 pb-6 border-b border-hairline">
          <div className="flex gap-2">
            <dt>{t('legal.effective')}:</dt>
            <dd className="text-white tabular">{effectiveDate}</dd>
          </div>
          <div className="flex gap-2">
            <dt>{t('legal.contact')}:</dt>
            <dd>
              <a href={MAILTO} className="link">{EMAIL}</a>
            </dd>
          </div>
          <div className="flex gap-2">
            <dt>{t('legal.jurisdiction')}:</dt>
            <dd className="text-white">{t('legal.japan')}</dd>
          </div>
        </dl>

        <div lang="en" className="legal-content mt-8">
          {children}
        </div>
      </div>

      <style jsx global>{`
        .legal-content h2 {
          color: #ffffff;
          font-size: 20px;
          font-weight: 700;
          line-height: 1.3;
          margin-top: 40px;
          margin-bottom: 12px;
        }
        .legal-content h3 {
          color: #ffffff;
          font-size: 16px;
          font-weight: 600;
          margin-top: 24px;
          margin-bottom: 8px;
        }
        .legal-content p,
        .legal-content ul,
        .legal-content ol {
          color: var(--text-2);
          font-size: 15px;
          line-height: 1.75;
          margin-bottom: 12px;
        }
        .legal-content ul,
        .legal-content ol {
          padding-left: 20px;
        }
        .legal-content ul {
          list-style-type: disc;
        }
        .legal-content ol {
          list-style-type: decimal;
        }
        .legal-content li {
          margin-bottom: 6px;
        }
        .legal-content strong {
          color: #ffffff;
          font-weight: 600;
        }
        .legal-content code {
          font-size: 13px;
          color: #ffffff;
          background: var(--raised);
          padding: 1px 6px;
          border-radius: 4px;
        }
        .legal-content a {
          color: var(--link);
          text-decoration: underline;
          text-decoration-color: rgba(183, 155, 255, 0.4);
          text-underline-offset: 3px;
        }
        .legal-content a:hover {
          text-decoration-color: var(--link);
        }
        .legal-content section {
          border-top: 1px solid var(--hairline);
          padding-top: 8px;
        }
        .legal-content section:first-child {
          border-top: none;
          padding-top: 0;
        }
        .legal-content section:first-child h2 {
          margin-top: 0;
        }
        .legal-content table {
          width: 100%;
          border-collapse: collapse;
          font-size: 14px;
          color: var(--text-2);
          margin-bottom: 12px;
        }
        .legal-content th,
        .legal-content td {
          text-align: left;
          vertical-align: top;
          padding: 8px 12px 8px 0;
          border-bottom: 1px solid var(--hairline);
        }
        .legal-content th {
          color: #ffffff;
          font-weight: 600;
        }
      `}</style>
    </>
  )
}
