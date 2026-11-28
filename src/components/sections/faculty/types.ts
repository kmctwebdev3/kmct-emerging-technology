export interface FacultyItemData {
  id: string
  name: string
  designation: string
  departmentId?: string
  departmentName?: string
  departmentSlug?: string
  imageUrl?: string | null
  imageAlt?: string
  email?: string | null
  specialization?: string | null
  pdfUrl?: string | null
  order?: number
}
