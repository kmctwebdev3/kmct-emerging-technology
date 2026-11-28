export interface InstitutionBasedIEDCItem {
  id: string
  name: string
}

export interface InstitutionBasedIEDCsData {
  heading: string
  description?: string
  institutions: InstitutionBasedIEDCItem[]
}

export interface InstitutionBasedIEDCsProps {
  data?: InstitutionBasedIEDCsData | null
  className?: string
}


