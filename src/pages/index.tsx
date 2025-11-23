import React from 'react'
import { translate } from '@docusaurus/Translate'
import useDocusaurusContext from '@docusaurus/useDocusaurusContext'
import Layout from './layout'
import { StarryBackground } from '../components/starry-background'
import { SectionComposable } from '../components/home/section-composable'
import { SectionRisc } from '../components/home/section-risc'
import { SectionSolidity } from '../components/home/section-solidity'
import { SectionRust } from '../components/home/section-rust'
import { SectionInterop } from '../components/home/section-interop'
import { SectionHero } from '../components/home/section-hero'

export default function Home() {
  const {
    i18n: { currentLocale },
  } = useDocusaurusContext()

  const metaTitle = translate({ id: 'home.meta.title', message: 'Home | ink!' })
  const metaDescription = translate({
    id: 'home.meta.description',
    message: 'ink! is the Rust smart contract language of Polkadot. Running on RISC-V and PolkaVM.',
  })
  const metaKeywords = translate({
    id: 'home.meta.keywords',
    message: 'Smart contracts, Rust, Polkadot, PolkaVM, RISC-V',
  })
  const localeTag = currentLocale === 'es' ? 'es_ES' : 'en_US'

  const head = (
    <>
      <title>{metaTitle}</title>
      <meta name="description" content={metaDescription} />
      <meta name="keywords" content={metaKeywords} />
      <meta name="author" content="ink! Alliance" />
      <meta property="og:title" content={metaTitle} />
      <meta property="og:description" content={metaDescription} />
      <meta property="og:image" content="https://use.ink/img/opengraph/home.png" />
      <meta property="og:url" content="https://use.ink/" />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="ink!" />
      <meta property="og:locale" content={localeTag} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content="ink! logo" />
      <meta property="og:image:type" content="image/png" />
    </>
  )

  return (
    <Layout head={head} className="!mt-0">
      <div style={{ width: '100vw', height: '350vh', position: 'absolute', top: 0, left: 0, zIndex: -1 }}>
        <StarryBackground className="!fixed" />
      </div>
      <div className="relative">
        <SectionHero />
        <SectionInterop />
        <SectionRust />
        <SectionSolidity />
        <SectionRisc />
        <SectionComposable />
      </div>
    </Layout>
  )
}
