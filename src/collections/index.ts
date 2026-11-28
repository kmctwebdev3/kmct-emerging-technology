import { Users } from './Users'
import { Media } from './Media'
import { Pages } from './Pages'
import { Categories } from './Categories'
import { Posts } from './Posts'
import { NewsAndEvents } from './NewsAndEvents'
import { Gallery } from './Gallery'
import { ClubsAndAssociations } from './ClubsAndAssociations'
import { Downloads } from './Downloads'
import { Faculty } from './Faculty'
import { Grievances } from './Grievances'
import { ContactEnquiries } from './ContactEnquiries'
import { PlacedStudents } from './PlacedStudents'
import { Committees } from './Committees'

export {
  Users,
  Media,
  Pages,
  Categories,
  Posts,
  NewsAndEvents,
  Gallery,
  ClubsAndAssociations,
  Downloads,
  Faculty,
  Grievances,
  ContactEnquiries,
  PlacedStudents,
  Committees,
}

export const collections = [
  // 1. Website & Academics
  Pages,
  Media,
  Faculty,
  PlacedStudents,
  ClubsAndAssociations,
  Committees,
  Downloads,

  // 2. Inquiries & Grievances
  ContactEnquiries,
  Grievances,

  // 3. News & Media
  NewsAndEvents,
  Gallery,
  Posts,
  Categories,

  // 4. System & Settings
  Users,
]

