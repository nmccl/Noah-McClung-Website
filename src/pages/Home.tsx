import { Intro } from '@/sections/Intro'
import { NowWorkingOn } from '@/sections/NowWorkingOn'
import { AppsSection } from '@/sections/AppsSection'
import { ArchiveTeaser } from '@/sections/ArchiveTeaser'
import { AboutTeaser } from '@/sections/AboutTeaser'

export function Home() {
  return (
    <>
      <Intro />
      <NowWorkingOn />
      <AppsSection />
      <ArchiveTeaser
        number="02"
        label="Writing"
        title="Writing"
        description="Notes on building software — technical essays and lessons from the process."
        linkLabel="View archive"
        linkHref="/writing"
        emptyNote="First entry pending."
      />
      <AboutTeaser />
    </>
  )
}
