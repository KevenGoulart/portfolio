import Link from 'next/link'
import { useTranslations } from 'next-intl'
import { PERSONAL_PROJECTS, type Project } from '@/lib/projects'
import { ProjectCard, type ProjectCardItem } from '../project-cards'
import { Signpost } from '../journey/pixel'

// personal projects with their texts from messages/*.json (Projects.<key>)
export function usePersonalCards(projects: Project[]): ProjectCardItem[] {
  const t = useTranslations('Projects')
  return projects.map(({ key, caseStudy, ...project }) => ({
    ...project,
    summary: t(`${key}.summary`),
    ...(caseStudy
      ? {
          problem: t(`${key}.problem`),
          highlights: t.raw(`${key}.highlights`) as string[]
        }
      : {})
  }))
}

export default function Projects() {
  const t = useTranslations('Projects')
  const cards = usePersonalCards(PERSONAL_PROJECTS)

  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="journey-section gap-[clamp(10px,1.2vw,20px)]"
    >
      <Signpost id="projects-title">{t('title')}</Signpost>
      {cards.map((card) => (
        <ProjectCard key={card.title} card={card} />
      ))}
      <Link href="/projects" className="pixel-button shrink-0 !text-lg">
        {t('more')} ▶
      </Link>
    </section>
  )
}
