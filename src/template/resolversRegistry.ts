import { resolveAboutData } from './about/resolve'
import { resolveContactData } from './contact/resolve'
import { resolveBlogData } from './blog/resolve'
import { resolveDownloadsData } from './downloads/resolve'
import { resolveNewsAndEventsData } from './news-and-events/resolve'
import { resolveGalleryData } from './gallery/resolve'
import { resolveLegalData } from './legal/resolve'
import { resolveGoverningBodyData } from './governing-body/resolve'
import { resolvePrincipalMessageData } from './principal-message/resolve'
import { resolvePrincipalDeskData } from './principal-desk/resolve'
import { resolveDepartmentData } from './department/resolve'
import { resolveGrievanceData } from './grievance/resolve'
import { resolveClubsAndAssociationsData } from './clubs-and-associations/resolve'
import { resolveFacilitiesData } from './facilities/resolve'
import { resolveFacultyData } from './faculty/resolve'
import { resolveAcademicProgramData } from './academicprogram/resolve'
import { resolvePlacementData } from './placement/resolve'
import { resolvePlacedStudentsData } from './placed-students/resolve'
import { resolveAdmissionData } from './admission/resolve'
import { resolveMouData } from './mou/resolve'
import { resolveAlumniData } from './alumni/resolve'
import { resolveCommitteesAndCellsData } from './committees-and-cells/resolve'
import { resolveResearchAndDevelopmentData } from './research-and-development/resolve'
import { resolveIicData } from './iic/resolve'
import { resolveIedcData } from './iedc/resolve'
import { resolveNssData } from './nss/resolve'
import { resolveIqacData } from './iqac/resolve'

export type TemplateKey =
  | 'about'
  | 'alumni'
  | 'contact'
  | 'blog'
  | 'downloads'
  | 'news-and-events'
  | 'gallery'
  | 'legal'
  | 'governing-body'
  | 'principal-message'
  | 'principal-desk'
  | 'department'
  | 'grievance'
  | 'clubs-and-associations'
  | 'facilities'
  | 'faculty'
  | 'academicprogram'
  | 'placement'
  | 'placed-students'
  | 'admission'
  | 'mou'
  | 'committees-and-cells'
  | 'research-and-development'
  | 'iic'
  | 'iedc'
  | 'nss'
  | 'iqac'

export const templateResolvers: Record<TemplateKey, (overrides?: any) => any> = {
  about: resolveAboutData,
  alumni: resolveAlumniData,
  contact: resolveContactData,
  blog: resolveBlogData,
  downloads: resolveDownloadsData,
  'news-and-events': resolveNewsAndEventsData,
  gallery: resolveGalleryData,
  legal: resolveLegalData,
  'governing-body': resolveGoverningBodyData,
  'principal-message': resolvePrincipalMessageData,
  'principal-desk': resolvePrincipalDeskData,
  department: resolveDepartmentData,
  grievance: resolveGrievanceData,
  'clubs-and-associations': resolveClubsAndAssociationsData,
  facilities: resolveFacilitiesData,
  faculty: resolveFacultyData,
  academicprogram: resolveAcademicProgramData,
  placement: resolvePlacementData,
  'placed-students': resolvePlacedStudentsData,
  admission: resolveAdmissionData,
  mou: resolveMouData,
  'committees-and-cells': resolveCommitteesAndCellsData,
  'research-and-development': resolveResearchAndDevelopmentData,
  iic: resolveIicData,
  iedc: resolveIedcData,
  nss: resolveNssData,
  iqac: resolveIqacData,
}


