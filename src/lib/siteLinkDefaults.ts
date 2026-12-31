const destinations: Record<string, string> = {
  'INSTITUTE OF AGRICULTURAL EXTENSION, EDUCATION AND RURAL DEVELOPMENT': '/?page=agricultural-extension',
  'INSTITUTE OF AGRICULTURAL EXTENSION & RURAL DEVELOPMENT': '/?page=agricultural-extension',
  'INSTITUTE OF AGRICULTURAL EXTENSION AND RURAL DEVELOPMENT': '/?page=agricultural-extension',
  'INSTITUTE OF PHARMACY, PHYSIOLOGY & PHARMACOLOGY': '/?page=physiology-pharmacology',
  'DEPARTMENT OF PHARMACY': '/?page=pharmacy-department',
  'INSTITUTE OF PHARMACY, PHYSIOLOGY AND PHARMACOLOGY': '/?page=physiology-pharmacology',
  'INSTITUTE OF PHYSIOLOGY AND PHARMACOLOGY': '/?page=physiology-pharmacology',
  'INSTITUTE OF PHYSIOLOGY & PHARMACOLOGY': '/?page=physiology-pharmacology',
  'PHYSIOLOGY & PHARMACOLOGY': '/?page=physiology-pharmacology',
  'INSTITUTE OF AGRICULTURAL & RESOURCE ECONOMICS': '/?page=agricultural-resource-economics',
  'INSTITUTE OF AGRICULTURAL AND RESOURCE ECONOMICS': '/?page=agricultural-resource-economics',
  'INSTITUTE OF AGRICULTURAL AND RESOURCE ECONOMINCS': '/?page=agricultural-resource-economics',
  'INSTITUTE OF MICROBIOLOGY': '/?page=microbiology-institute',
  'INSTITUTE OF BUSINESS MANAGEMENT SCIENCES': '/?page=business-management-sciences',
  'INSTITUTE OF BUSINESS MANAGEMENT SCIENCES (IBMS)': '/?page=business-management-sciences',
  'NATIONAL INSTITUTE OF FOOD SCIENCE & TECHNOLOGY (NIFSAT)': '/?page=food-science-institute',
  'NATIONAL INSTITUTE OF FOOD SCIENCE AND TECHNOLOGY (NIFSAT)': '/?page=food-science-institute',
  'NIFSAT': '/?page=food-science-institute',
  'INSTITUTE OF SOIL & ENVIRONMENTAL SCIENCES': '/?page=soil-environmental-sciences',
  'INSTITUTE OF SOIL AND ENVIRONMENTAL SCIENCES': '/?page=soil-environmental-sciences',
  'INSTITUTE OF HORTICULTURAL SCIENCES': '/?page=horticultural-sciences',
  'INSTITUTE OF HORTICULTURE SCIENCES': '/?page=horticultural-sciences',
  'VISION 2050 & HERITAGE': '/?section=vision',
  'VISION 2050': '/?section=vision',
  'FACULTIES & PROGRAMS': '/?page=faculty-staff',
  'FACULTY & PROGRAMS': '/?page=faculty-staff',
  'FACULTY AND STAFF': '/?page=faculty-staff',
  'FACULTY & STAFF': '/?page=faculty-staff',
  'RESEARCH & INNOVATION': 'https://oric.uaf.edu.pk/',
  'RESEARCH AND INNOVATION': 'https://oric.uaf.edu.pk/',
  'ORIC': 'https://oric.uaf.edu.pk/',
  'CAMPUS LIFE & GREEN SPACES': '/?section=explore-uaf',
  'CAMPUS LIFE AND GREEN SPACES': '/?section=explore-uaf',
  'EXPLORE YOUR FUTURE': '/?section=explore-uaf',
  'UNIVERSITY ADMINISTRATION': '/?section=administration',
  'LATEST NEWS & EVENTS': '/?section=latest-events',
  'MERIT CALCULATOR': '#merit-calculator',
  'ASK UAF GUIDE': '#advisor',
  'NEWS AND EVENTS': '/?page=news-and-events',
  'COMMUNITY COLLEGE': '/?page=community-college',
  'CAS WEATHER STATION': 'https://www.weatherlink.com/embeddablePage/show/190aff247a3647329dd5b87d11c16f3d/summary',
  'SCHOLARSHIPS': '/?page=dfaua',
  'WORK TENDERS': '/?page=procurement-inventory&section=tenders',
  'MULTI-AUTHOR BOOKS': 'https://onlinebooks.uaf.edu.pk/',
  'ONLINE FEE VOUCHER': 'https://appserver1.uaf.edu.pk/ords/r/uaf/a143/feevoucher',
  'CAREER DEVELOPMENT CENTER': '/?page=dfaua&section=office-career',
  'QUICK FACTS': 'https://web.uaf.edu.pk/UploadFiles/Announcements/oric_quick_facts.pdf',
  'LIBRARY': 'https://sites.google.com/view/uafmainlibrary',
  'ANNUAL REPORTS': '/?page=annual-reports',
  'CAMPUS NEWS': '/?page=campus-news',
  'AGROMET BULLETIN': '/?page=agromet-bulletin',
  'AGROMENT BULLETIN': '/?page=agromet-bulletin',
  'JOURNALS': '/?page=journals',
  'SUSTAINABILITY POLICY': '/?page=sustainability-policy',
  'DOWNLOADS': '/?page=downloads',
  'JOBS': '/?page=jobs',
  'CAREERS & TENDERS': '/?page=jobs',
  'FACULTY AND STAFF DIRECTORY': '/?page=faculty-staff',
  'RTI': '/?page=rti',
  'RIGHT TO INFORMATION': '/?page=rti',
  'ACT, STATUES, RULES AND REGULATIONS': '/?page=act-statues-rules',
  'VICE CHANCELLOR OFFICE': '/?page=vice-chancellor-office',
  'PRO-VICE CHANCELLOR OFFICE': '/?page=pro-vice-chancellor-office',
  'HUMAN RESOURCE': '/?page=human-resource-office',
  'DIRECTORATE OF ACADEMICS': '/?page=academics-office',
  'TREASURER OFFICE': '/?page=treasurer-office',
  'REGISTRAR OFFICE': '/?page=registrar-office',
  'FORMER VICE CHANCELLORS': '/?page=former-vice-chancellors',
  'CONTROLLER OF EXAMINATIONS': '/?page=controller-examinations',
  'PUBLIC RELATIONS AND MEDIA': '/?page=public-relations',
  'DIRECTORATE OF PRESS & PUBLICATIONS': '/?page=press-publications',
  'DIRECTORATE OF ITRCDB': '/?page=itrcdb',
  'DIRECTORATE OF GRADUATE STUDIES': '/?page=graduate-studies',
  'DIRECTORATE OF PROCUREMENT AND INVENTORY CONTROL': '/?page=procurement-inventory',
  'DIRECTORATE OF STUDENT AFFAIRS': '/?page=student-affairs',
  'DIRECTORATE OF EXTERNAL LINKAGES': '/?page=external-linkages',
  'DIRECTORATE OF SPORTS': '/?page=sports',
  'DIRECTORATE OF FARMS': '/?page=farms',
  'DIRECTORATE OF OUTREACH': '/?page=outreach',
  'DIRECTORATE OF FINANCIAL ASSISTANCE AND UNIVERSITY ADVANCEMENT': '/?page=dfaua',
  'DIRECTORATE OF PLANNING AND DEVELOPMENT': '/?page=planning-development',
  'DIRECTORATE OF MONITORING & EVALUATION': '/?page=monitoring-evaluation',
  'BUSINESS INCUBATION CENTER': '/?page=business-incubation',
  'QUALITY ENHANCEMENT CELL': '/?page=quality-enhancement-cell',
  'SENIOR TUTOR OFFICE': '/?page=senior-tutor-office',
  "FOREIGN STUDENTS' ADVISOR": '/?page=foreign-students-advisor',
  'AGRI LEARN LMS': 'https://lms.uaf.edu.pk',
  'AGRILEARN LMS': 'https://lms.uaf.edu.pk',
  'SIS STUDENT PORTAL': 'https://sis.uaf.edu.pk',
  'ALUMNI': 'https://alumni.uaf.edu.pk/',
  'PKNC': 'https://pkncuaf.com/',
  'COMPLAINTS / SUGGESTIONS': 'https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=bAnfdXKL5Eibkcv3nYfuOumKB54nspVDniZ1E3aNzBNUN1hBMk9LS09DWlEwVFdZRzRUOVRQVDJBWS4u',
  'COMPLAINTS/SUGGESTIONS': 'https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=bAnfdXKL5Eibkcv3nYfuOumKB54nspVDniZ1E3aNzBNUN1hBMk9LS09DWlEwVFdZRzRUOVRQVDJBWS4u',
  'STAFF LOGIN': 'https://web.uaf.edu.pk/Login',
  'SCHEDULE A MEETING WITH VC': 'https://bookings.cloud.microsoft/book/ViceChancellorUAF@pern.onmicrosoft.com/s/WPAVUqvazU-frhK7rH1RvA2?ismsaljsauthenabled',
  'SCHEDULE A PERSONAL APPOINTMENT WITH VICE CHANCELLOR': 'https://bookings.cloud.microsoft/book/ViceChancellorUAF@pern.onmicrosoft.com/s/WPAVUqvazU-frhK7rH1RvA2?ismsaljsauthenabled',
};

export const normalizeSiteLinkLabel = (label?: string) => String(label || '')
  .replace(/<[^>]*>/g, ' ')
  .replace(/&amp;/gi, '&')
  .replace(/[▾▼⌄]/g, '')
  .replace(/\s+/g, ' ')
  .trim()
  .toUpperCase();

export const getSiteLinkDestination = (label?: string) => destinations[normalizeSiteLinkLabel(label)];

export const withDefaultSiteLink = <T extends { text?: string; label?: string; url?: string; iconName?: string }>(element: T): T => {
  const iconDestination: Record<string, string> = {
    YouTube: 'https://www.youtube.com/channel/UCitvld56lqE3V1phrPrikyg',
    Facebook: 'https://www.facebook.com/UniversityOfAgricultureFaisalabadPakistan/',
    LinkedIn: 'https://www.linkedin.com/school/university-of-agriculture-faisalabad/',
  };
  const socialTarget = element.iconName ? iconDestination[element.iconName] : undefined;
  if (socialTarget) return { ...element, url: socialTarget };
  const target = getSiteLinkDestination(element.text || element.label);
  return target ? { ...element, url: target } : element;
};

export const refreshUniversityFooterDraft = <T extends { meta?: any; elements?: any[] }>(page: T): T => {
  const isUniversityFooter = page.meta?.template === 'site-footer' ||
    String(page.meta?.title || '').trim().toLowerCase() === 'university footer';
  if (!isUniversityFooter || !Array.isArray(page.elements)) return page;
  const socialX: Record<string, number> = { YouTube: 56, Facebook: 104, LinkedIn: 152 };
  const elements = page.elements
    .filter((element) => !(element.iconName === 'Instagram' || /instagram|meet vc secretariat/i.test(`${element.text || ''} ${element.label || ''}`)))
    .map((element) => {
      const refreshed = withDefaultSiteLink(element);
      if (element.iconName && socialX[element.iconName] !== undefined) {
        return { ...refreshed, x: socialX[element.iconName] };
      }
      if (element.type === 'hyperlink' && element.text === 'Faculties & Programs') {
        return { ...refreshed, text: 'Faculty & Staff', url: '/?page=faculty-staff' };
      }
      return refreshed;
    });
  return { ...page, meta: { ...page.meta, template: 'site-footer' }, elements };
};
