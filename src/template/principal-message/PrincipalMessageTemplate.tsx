import ReusableHero from '@/components/reusable/ReusableHero'
import ProfileSummary from '@/components/sections/principalMessage/ProfileSummary'
import MessageContent from '@/components/sections/principalMessage/MessageContent'
import type { PrincipalMessageData } from './types'

export interface PrincipalMessageTemplateProps {
  data: PrincipalMessageData
}

export const PrincipalMessageTemplate: React.FC<PrincipalMessageTemplateProps> = ({ data }) => {
  return (
    <main className="flex flex-col min-h-screen bg-background relative overflow-hidden">
      {data.visibility.hero && (
        <ReusableHero data={data.hero} />
      )}
      {data.visibility.profileSummary && (
        <ProfileSummary data={data.profileSummary} />
      )}
      {data.visibility.messageContent && (
        <MessageContent data={data.messageContent} />
      )}
    </main>
  )
}
