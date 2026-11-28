
export interface PrincipalHeroData {
  enabled?: boolean
  title: string
  description: string
  backgroundImage: string | null
  imageAlt: string
}

export interface ProfileSummaryData {
  enabled?: boolean
  image: string | null
  eyebrow: string
  name: string
  role: string
  qualifications: string
  shortDescription: string
}

export interface MessageContentData {
  enabled?: boolean
  title: string
  content: any // RichText
}

export interface PrincipalSectionsVisibility {
  hero: boolean
  profileSummary: boolean
  messageContent: boolean
}

export interface PrincipalMessageData {
  hero: PrincipalHeroData
  profileSummary: ProfileSummaryData
  messageContent: MessageContentData
  visibility: PrincipalSectionsVisibility
}
