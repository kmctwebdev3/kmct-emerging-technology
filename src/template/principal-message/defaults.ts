import type { PrincipalMessageData } from './types'

export const principalMessageDefaults: PrincipalMessageData = {
  hero: {
    enabled: true,
    title: 'Message from the Principal',
    description: 'Guiding our institution towards excellence and innovation in education.',
    backgroundImage: '/assets/about/about-hero-fallback.png',
    imageAlt: 'Message from the Principal',
  },
  profileSummary: {
    enabled: true,
    image: null,
    eyebrow: "PRINCIPAL'S DESK",
    name: 'Prof. Dr. Abdul Gafur M.',
    role: 'Principal',
    qualifications: 'B.Tech, M.Tech, Ph.D, FIE, SM-IEEE',
    shortDescription: 'Prof. Dr. Abdul Gafur M. is the founding Principal of KMCT Institute of Emerging Technology and Management (KMCT-IETM). With over two decades of extensive academic and administrative experience across top engineering institutions in India and abroad, he brings visionary leadership dedicated to fostering academic excellence.',
  },
  messageContent: {
    enabled: true,
    title: 'About the Principal',
    content: [
      {
        children: [
          {
            text: 'Prof. Dr. Abdul Gafur M. is the founding Principal of KMCT Institute of Emerging Technology and Management (KMCT- IETM), Manassery, Mukkam, Kozhikode. ',
          },
          {
            text: 'With over two decades of extensive academic and administrative experience across top engineering institutions in India and abroad, he brings visionary leadership dedicated to fostering academic excellence, research innovation, and institutional growth.',
            bold: true,
          },
          {
            text: ' Dr. Gafur completed his Ph.D. in Computer Science and Engineering from JNTU Hyderabad, holds an M.Tech from NIT Calicut, and earned his B.Tech from Kannur University. His distinguished academic career includes key roles at MES College of Engineering (Kuttippuram), Sambhram Institute of Technology (Bangalore), Visvesvaraya Technological University (VTU), Ilahia College of Engineering, and nine years of international faculty experience at the University of Tabuk, Kingdom of Saudi Arabia. He also completed the Executive Leadership Programme from IIM Calcutta.',
          },
        ],
      },
    ],
  },
  visibility: {
    hero: true,
    profileSummary: true,
    messageContent: true,
  },
}
