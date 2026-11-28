import { AboutTemplate } from './about/AboutTemplate'
import { ContactTemplate } from './contact/ContactTemplate'
import { BlogTemplate } from './blog/BlogTemplate'
import { DownloadsTemplate } from './downloads/DownloadsTemplate'
import { NewsAndEventsTemplate } from './news-and-events/NewsAndEventsTemplate'
import { GalleryTemplate } from './gallery/GalleryTemplate'
import { LegalTemplate } from './legal/LegalTemplate'
import { GoverningBodyTemplate } from './governing-body/GoverningBodyTemplate'
import { PrincipalMessageTemplate } from './principal-message/PrincipalMessageTemplate'
import { PrincipalDeskTemplate } from './principal-desk/PrincipalDeskTemplate'
import { DepartmentTemplate } from './department/DepartmentTemplate'
import { GrievanceTemplate } from './grievance/GrievanceTemplate'
import { ClubsAndAssociationsTemplate } from './clubs-and-associations/ClubsAndAssociationsTemplate'
import { FacilitiesTemplate } from './facilities/FacilitiesTemplate'
import { FacultyTemplate } from './faculty/FacultyTemplate'
import { AcademicProgramTemplate } from './academicprogram/AcademicProgramTemplate'
import { PlacementTemplate } from './placement/PlacementTemplate'
import { PlacedStudentsTemplate } from './placed-students/PlacedStudentsTemplate'
import { AdmissionTemplate } from './admission/AdmissionTemplate'
import { MouTemplate } from './mou/MouTemplate'
import { AlumniTemplate } from './alumni/AlumniTemplate'
import { CommitteesAndCellsTemplate } from './committees-and-cells/CommitteesAndCellsTemplate'
import { ResearchAndDevelopmentTemplate } from './research-and-development/ResearchAndDevelopmentTemplate'
import { IicTemplate } from './iic/IicTemplate'
import { IedcTemplate } from './iedc/IedcTemplate'
import { NssTemplate } from './nss/NssTemplate'
import { IqacTemplate } from './iqac/IqacTemplate'
import type { TemplateKey } from './registry'
import type React from 'react'

export const templateComponents = {
  blog: BlogTemplate,
  downloads: DownloadsTemplate,
  'news-and-events': NewsAndEventsTemplate,
  gallery: GalleryTemplate,
  legal: LegalTemplate,
  'governing-body': GoverningBodyTemplate,
  'principal-message': PrincipalMessageTemplate,
  'principal-desk': PrincipalDeskTemplate,
  department: DepartmentTemplate,
  grievance: GrievanceTemplate,
  'clubs-and-associations': ClubsAndAssociationsTemplate,
  facilities: FacilitiesTemplate,
  faculty: FacultyTemplate,
  academicprogram: AcademicProgramTemplate,
  placement: PlacementTemplate,
  'placed-students': PlacedStudentsTemplate,
  admission: AdmissionTemplate,
  mou: MouTemplate,
  alumni: AlumniTemplate,
  'committees-and-cells': CommitteesAndCellsTemplate,
  'research-and-development': ResearchAndDevelopmentTemplate,
  iic: IicTemplate,
  iedc: IedcTemplate,
  nss: NssTemplate,
  iqac: IqacTemplate,
}

export const templateRegistry: Record<TemplateKey, React.ComponentType<any>> = {
  about: AboutTemplate,
  alumni: AlumniTemplate,
  contact: ContactTemplate,
  blog: BlogTemplate,
  downloads: DownloadsTemplate,
  'news-and-events': NewsAndEventsTemplate,
  gallery: GalleryTemplate,
  legal: LegalTemplate,
  'governing-body': GoverningBodyTemplate,
  'principal-message': PrincipalMessageTemplate,
  'principal-desk': PrincipalDeskTemplate,
  department: DepartmentTemplate,
  grievance: GrievanceTemplate,
  'clubs-and-associations': ClubsAndAssociationsTemplate,
  facilities: FacilitiesTemplate,
  faculty: FacultyTemplate,
  academicprogram: AcademicProgramTemplate,
  placement: PlacementTemplate,
  'placed-students': PlacedStudentsTemplate,
  admission: AdmissionTemplate,
  mou: MouTemplate,
  'committees-and-cells': CommitteesAndCellsTemplate,
  'research-and-development': ResearchAndDevelopmentTemplate,
  iic: IicTemplate,
  iedc: IedcTemplate,
  nss: NssTemplate,
  iqac: IqacTemplate,
}


