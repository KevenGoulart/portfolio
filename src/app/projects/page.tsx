import type { Metadata } from 'next'
import Link from 'next/link'
import { useTranslations } from 'next-intl'
import { getTranslations } from 'next-intl/server'
import { FaArrowLeft, FaGithub } from 'react-icons/fa'
import LanguageSelector from '@/components/language-selector'
import { Signpost } from '@/components/journey/pixel'
import { ProjectCard, type ProjectCardItem } from '@/components/project-cards'
import { usePersonalCards } from '@/components/sections/projects'
import {
  ALL_PROJECTS_URL,
  MORE_PROJECTS,
  PERSONAL_PROJECTS
} from '@/lib/projects'

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('Projects')
  return {
    title: t('pageMetaTitle'),
    description: t('pageMetaDescription'),
    alternates: { canonical: '/projects' }
  }
}

export default function ProjectsPage() {
  const t = useTranslations('Projects')
  const cards: ProjectCardItem[] = [
    ...usePersonalCards([...PERSONAL_PROJECTS, ...MORE_PROJECTS]),
    {
      image: '/github.webp',
      title: t('otherProjects'),
      summary: t('otherProjectsDescription'),
      tech: [],
      code: ALL_PROJECTS_URL
    }
  ]

  return (
    <div className="flex min-h-dvh flex-col bg-[linear-gradient(#2a78d2,#58a0e3_45%,#a2ccef)] font-sans text-[#2e222f]">
      <nav className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-2 px-4 pt-4">
        <Link href="/#projects" className="pixel-button" data-variant="paper">
          <FaArrowLeft className="size-3" aria-hidden="true" />
          {t('back')}
        </Link>
        <div className="flex items-center gap-1">
          <a
            href={ALL_PROJECTS_URL}
            target="_blank"
            rel="noreferrer"
            className="pixel-button"
          >
            <FaGithub className="size-4" aria-hidden="true" />
            {t('github')}
          </a>
          <LanguageSelector />
        </div>
      </nav>

      <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col items-center gap-8 px-4 pb-16 pt-8">
        <header className="flex flex-col items-center">
          <Signpost as="h1" className="!m-0 !self-center [--s:0.6]">
            {t('pageTitle')}
          </Signpost>
          <p className="sign-board !max-w-xl !px-5 !py-2.5 !text-base !normal-case !leading-snug">
            {t('pageIntro')}
          </p>
        </header>

        <ul className="grid w-full grid-cols-[repeat(auto-fill,minmax(min(84vw,380px),1fr))] justify-items-center gap-x-6 gap-y-8">
          {cards.map((card) => (
            <li key={card.title} className="flex">
              <ProjectCard card={card} />
            </li>
          ))}
        </ul>
      </main>
    </div>
  )
}
