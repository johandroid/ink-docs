import React from 'react'
import { motion } from 'motion/react'
import Link from '@docusaurus/Link'
import Translate, { translate } from '@docusaurus/Translate'
import { Button } from '../ui/button'
import { MainCta } from './main-cta'
import { Star } from '@phosphor-icons/react'
import { AnimatedText } from '../animated-text'
import { RiveAnimation } from '../rive-animation'
import { Alignment, Layout } from '@rive-app/react-canvas'

import { useCurrentVersion } from '@site/src/hooks/use-current-version'
import { LocaleToggleButton } from '../locale-toggle'

export function SectionHero() {
  const currentVersion = useCurrentVersion()
  const starNotice = translate({ id: 'home.hero.notice', message: '1.4K+ stars on GitHub!' })
  const title = translate({ id: 'home.hero.title', message: 'Build Rust-Based Smart Contracts' })
  const description = translate({
    id: 'home.hero.description',
    message: 'Build, test, and deploy smart contracts with ink!',
  })

  return (
    <section className="relative flex flex-col lg:h-[710px] pointer-events-none section-intro">
      <div className="container lg:!px-0 relative z-10 flex flex-col items-center justify-center mb-16">
        <MainCta
          classNames={{
            container: 'h-full',
            textWrapper: 'lg:w-[500px] min-h-[70vh] lg:h-auto flex flex-col justify-center',
          }}
          notice={
            <a
              className="flex flex-row items-center gap-2 !text-[#ffc249] hover:!text-[rgb(189,130,253)] justify-center lg:justify-start pointer-events-auto"
              href="https://github.com/use-ink/ink"
              target="_blank"
              rel="noreferrer"
            >
              <Star size={16} weight="fill" className="inline animate-flip" />
              <AnimatedText text={starNotice} element="span" className="text-[16px] font-[600]" />
            </a>
          }
          title={title}
          description={description}
          cta={
            <div className="flex flex-col gap-3 md:flex-row">
              <Link
                to={`/docs/${currentVersion?.label ?? 'v5'}`}
                className=" !transition-all duration-300 flex-1 lg:flex-none pointer-events-auto"
              >
                <Button size="lg" className="w-full lg:w-auto">
                  <Translate id="home.hero.startBuilding">Start building</Translate>
                </Button>
              </Link>

              <Link to="/tutorials" className="flex-1 pointer-events-auto lg:flex-none">
                <Button variant="secondary" size="lg" className="!transition-all duration-300 w-full lg:w-auto">
                  <Translate id="home.hero.viewTutorials">View tutorials</Translate>
                </Button>
              </Link>

              <LocaleToggleButton className="flex-1 lg:flex-none" />
            </div>
          }
          media={
            <motion.div
              initial={{ opacity: 0, y: -100, x: 10 }}
              animate={{ opacity: 1, y: -10, x: 10 }}
              transition={{ duration: 1.5, ease: 'easeInOut' }}
              className="w-full h-full px-0 overflow-hidden md:px-4"
            >
              <div className="w-full mt-8 lg:mt-0 h-[550px] lg:h-[710px] scale-[115%] lg:scale-125">
                <RiveAnimation
                  src="animations/Hero.riv"
                  autoplay={true}
                  animations={['main', 'head', 'code', 'floating']}
                  layout={
                    new Layout({
                      alignment: Alignment.Center,
                    })
                  }
                />
              </div>
              {/* <Hero style={{ filter: 'drop-shadow(0 10px 10px #0003' }} className=" animate-float" /> */}
            </motion.div>
          }
        />
      </div>
    </section>
  )
}
