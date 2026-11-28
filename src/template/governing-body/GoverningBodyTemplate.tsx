import ReusableHero from '@/components/reusable/ReusableHero'
import Members from '@/components/sections/governingBody/Members'
import type { GoverningBodyPageData } from './types'

export interface GoverningBodyTemplateProps {
  data: GoverningBodyPageData
}

export function GoverningBodyTemplate({ data }: GoverningBodyTemplateProps) {
  return (
    <main className="w-full overflow-hidden">
      {data.visibility.hero && <ReusableHero data={data.hero} />}
      {data.visibility.members && <Members data={data.members} />}
    </main>
  )
}
