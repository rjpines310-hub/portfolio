import Book from '../components/Book'
import { Reveal } from '../components/Motion'
import { PageHeader, NextPage } from '../components/Page'
import type { Project } from '../types'

export default function Summary({ openProject }: { openProject: (p: Project) => void }) {
  return (
    <>
      <PageHeader eyebrow="Summary" title="Flip through my story" intro="Who I am, what I know, and what I've built — one page at a time. Scroll over the book, press next, or use the arrow keys to turn the pages."/>
      <section className="px-4 pb-24">
        <div className="max-w-6xl mx-auto">
          <Reveal y={60} scale={0.92}>
            <Book onOpenProject={openProject}/>
          </Reveal>
        </div>
      </section>
      <NextPage to="about" blurb="The longer version: background, values and education."/>
    </>
  )
}
