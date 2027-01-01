'use client';

import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Marquee2026Ticker } from './components/Marquee2026Ticker';
import { HeroSection } from './components/HeroSection';
import { VisionAndAnnouncementsSection } from './components/VisionAndAnnouncementsSection';
import { ViceChancellorMessageSection } from './components/ViceChancellorMessageSection';
import { ViceChancellorOfficePage } from './components/ViceChancellorOfficePage';
import { ProViceChancellorOfficePage } from './components/ProViceChancellorOfficePage';
import { MicrobiologyInstitutePage } from './components/MicrobiologyInstitutePage';
import { BusinessManagementPage } from './components/BusinessManagementPage';
import { PharmacyDepartmentPage } from './components/PharmacyDepartmentPage';
import { ResourceEconomicsPage } from './components/ResourceEconomicsPage';
import { PhysiologyInstitutePage } from './components/PhysiologyInstitutePage';
import { AgriculturalExtensionPage } from './components/AgriculturalExtensionPage';
import { FoodScienceInstitutePage } from './components/FoodScienceInstitutePage';
import { SoilInstitutePage } from './components/SoilInstitutePage';
import { HorticultureInstitutePage } from './components/HorticultureInstitutePage';
import { HumanResourceOfficePage } from './components/HumanResourceOfficePage';
import { AcademicsOfficePage } from './components/AcademicsOfficePage';
import { TreasurerOfficePage } from './components/TreasurerOfficePage';
import { RegistrarOfficePage } from './components/RegistrarOfficePage';
import { ExploreBentoSection } from './components/ExploreBentoSection';
import { CampusEventsSection } from './components/CampusEventsSection';
import { AdmissionsSection } from './components/AdmissionsSection';
import { AdministrationSection } from './components/AdministrationSection';
import { Footer } from './components/Footer';
import { FacultyPortalPage, type DepartmentSubView, FacultySection } from './components/FacultyPortalPage';
import { EventDetailPage } from './components/EventDetailPage';
import { AdmissionsDetailPage, type AdmissionCategory } from './components/AdmissionsDetailPage';
import { UndergraduateMeritListsPage } from './components/UndergraduateMeritListsPage';
import { PublishedSiteHeader } from './components/PublishedSiteHeader';
import { PublishedSiteFooter } from './components/PublishedSiteFooter';
import { RTIPage } from './components/RTIPage';
import { AnnualReportsPage } from './components/AnnualReportsPage';
import { CampusNewsPage } from './components/CampusNewsPage';
import { AgrometBulletinPage } from './components/AgrometBulletinPage';
import { NewsAndEventsPage } from './components/NewsAndEventsPage';
import { NewsDetailPage } from './components/NewsDetailPage';
import { JournalsPage } from './components/JournalsPage';
import { SustainabilityPolicyPage } from './components/SustainabilityPolicyPage';
import { DownloadsPage } from './components/DownloadsPage';
import { JobsPage } from './components/JobsPage';
import { FacultyStaffPage } from './components/FacultyStaffPage';
import { ControllerExaminationsPage } from './components/ControllerExaminationsPage';
import { PublicRelationsPage } from './components/PublicRelationsPage';
import { PressPublicationsPage } from './components/PressPublicationsPage';
import { ITRCDBPage } from './components/ITRCDBPage';
import { GraduateStudiesPage } from './components/GraduateStudiesPage';
import { ProcurementInventoryPage } from './components/ProcurementInventoryPage';
import { StudentAffairsPage } from './components/StudentAffairsPage';
import { ExternalLinkagesPage } from './components/ExternalLinkagesPage';
import { SportsPage } from './components/SportsPage';
import { FarmsPage } from './components/FarmsPage';
import { WaterManagementResearchCentrePage } from './components/WaterManagementResearchCentrePage';
import { ProfessionalTrainingPage } from './components/ProfessionalTrainingPage';
import { CABBPage } from './components/CABBPage';
import { CommunityCollegePage } from './components/CommunityCollegePage';
import { TobaTekSinghPage } from './components/TobaTekSinghPage';
import { DepalpurCampusPage } from './components/DepalpurCampusPage';
import { OutreachPage } from './components/OutreachPage';
import { FinancialAssistancePage } from './components/FinancialAssistancePage';
import { PlanningDevelopmentPage } from './components/PlanningDevelopmentPage';
import { MonitoringEvaluationPage } from './components/MonitoringEvaluationPage';
import { BusinessIncubationPage } from './components/BusinessIncubationPage';
import { QualityEnhancementPage } from './components/QualityEnhancementPage';
import { SeniorTutorOfficePage } from './components/SeniorTutorOfficePage';
import { ForeignStudentsAdvisorPage } from './components/ForeignStudentsAdvisorPage';
import { FormerViceChancellorsPage, UniversityStatutesPage } from './components/AboutReferencePages';

// Interactive Modals
import { ScheduleAppointmentModal } from './components/ScheduleAppointmentModal';
import { AdmissionEligibilityCalculatorModal } from './components/AdmissionEligibilityCalculatorModal';
import { UAFVirtualAdvisorModal } from './components/UAFVirtualAdvisorModal';
import { QuickSearchModal } from './components/QuickSearchModal';
import { BuilderLoginModal } from './components/BuilderLoginModal';
import { FacultyManagerModal } from './components/FacultyManagerModal';

// CMS & Page Builder Integration
import { AdminBuilder } from './page-builder/AdminBuilder';
import { AdminApprovalDashboard } from './page-builder/AdminApprovalDashboard';
import { PublicUserPanel } from './page-builder/PublicUserPanel';
import { buildTemplate } from './page-builder/pageTemplates';
import {
  getCurrentUser,
  setCurrentUser,
  SUPER_ADMIN_USER,
  type AuthUser
} from './page-builder/cmsStore';

import { BackToTop } from './components/BackToTop';
import { isFacultySectionPage } from './lib/routePaths';
import { installDocumentLinkSync } from './services/documentLinkStore';

const pageTargetPath = (target: string, section?: string) => {
  if (!target || target === 'home') return '/';
  if (target.startsWith('faculty:')) {
    const [, ...facultyParts] = target.split(':');
    return `/faculty/${facultyParts.map((part) => encodeURIComponent(part)).join('/')}`;
  }
  if (section && isFacultySectionPage(target)) return `/${encodeURIComponent(target)}/${encodeURIComponent(section)}`;
  return `/${encodeURIComponent(target)}`;
};

function AppContent() {
  useEffect(() => installDocumentLinkSync(), []);
  const [showWelcomeSplash, setShowWelcomeSplash] = useState(true);
  const [welcomeSplashReady, setWelcomeSplashReady] = useState(false);
  const [welcomeSplashFading, setWelcomeSplashFading] = useState(false);
  useEffect(() => {
    const frame = window.requestAnimationFrame(() => setWelcomeSplashReady(true));
    const fadeTimer = window.setTimeout(() => setWelcomeSplashFading(true), 3400);
    const hideTimer = window.setTimeout(() => setShowWelcomeSplash(false), 4000);
    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(fadeTimer);
      window.clearTimeout(hideTimer);
    };
  }, []);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const cardSelector = 'main article[class*="rounded"][class*="bg-white"]';
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => entry.target.classList.toggle('is-visible', entry.isIntersecting));
    }, { threshold: 0.12, rootMargin: '0px 0px -24px 0px' });
    const observeCards = () => {
      document.querySelectorAll<HTMLElement>(cardSelector).forEach((card) => {
        if (card.dataset.uafMotionObserved) return;
        card.dataset.uafMotionObserved = 'true';
        card.classList.add('uaf-card-motion');
        revealObserver.observe(card);
      });
    };
    observeCards();
    const mutationObserver = new MutationObserver(observeCards);
    mutationObserver.observe(document.body, { childList: true, subtree: true });
    return () => {
      mutationObserver.disconnect();
      revealObserver.disconnect();
    };
  }, []);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isAdvisorOpen, setIsAdvisorOpen] = useState(false);
  const [isCalculatorOpen, setIsCalculatorOpen] = useState(false);
  const [isAppointmentOpen, setIsAppointmentOpen] = useState(false);
  const [isFacultyManagerOpen, setIsFacultyManagerOpen] = useState(false);
  const [calculatorProgramId, setCalculatorProgramId] = useState<string | undefined>(undefined);
  const [, setSelectedFacultyFilter] = useState<string | null>(null);
  const [currentFacultyView, setCurrentFacultyView] = useState<string | null>(null);
  const [facultyInitialSection, setFacultyInitialSection] = useState<FacultySection | undefined>(undefined);
  const [facultyInitialSubView, setFacultyInitialSubView] = useState<DepartmentSubView | undefined>(undefined);

  // State for Selected Event Detail View
  const [currentEventView, setCurrentEventView] = useState<string | null>(null);

  // State for Selected Admissions Detail View
  const [currentAdmissionsView, setCurrentAdmissionsView] = useState<AdmissionCategory | null>(() => {
    if (typeof window === 'undefined') return null;
    const match = window.location.pathname.match(/^\/admissions\/([^/]+)\/?$/);
    return match ? decodeURIComponent(match[1]) : null;
  });

  // Authentication & CMS Workflow State
  const [currentUser, setCurrentUserState] = useState<AuthUser | null>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [currentCmsView, setCurrentCmsView] = useState<'admin_dashboard' | 'page_studio' | 'public_preview' | null>(null);
  const [publishedPageData, setPublishedPageData] = useState<any>(null);
  const [publishedPageLoading, setPublishedPageLoading] = useState(true);
  const [publishedPageNotFound, setPublishedPageNotFound] = useState(false);
  const [publishedPageTarget, setPublishedPageTarget] = useState('home');
  const [publishedPageIndex, setPublishedPageIndex] = useState<Record<string, any>>({});
  const [publishedSiteHeader, setPublishedSiteHeader] = useState<any>(null);
  const [publishedSiteFooter, setPublishedSiteFooter] = useState<any>(null);
  const [publishedPillNavigationIndex, setPublishedPillNavigationIndex] = useState<Record<string, any>>({});

  // Initial template data for Page Studio
  const [studioPageData, setStudioPageData] = useState<any>(() => {
    const defaultTpl = buildTemplate('faculty-directory') || buildTemplate('department-overview');
    return defaultTpl || { meta: { title: 'Faculty & Staff Directory' }, elements: [] };
  });

  useEffect(() => {
    const saved = getCurrentUser();
    if (saved) {
      setCurrentUserState(saved);
    }
  }, []);

  useEffect(() => {
    const cleanPageLinks = () => {
      document.querySelectorAll<HTMLAnchorElement>('a[href]').forEach((anchor) => {
        const rawHref = anchor.getAttribute('href');
        if (!rawHref) return;
        let url: URL;
        try {
          url = new URL(rawHref, window.location.origin);
        } catch {
          return;
        }
        const legacyPage = url.searchParams.get('page');
        if (!legacyPage || url.origin !== window.location.origin) return;
        url.pathname = pageTargetPath(legacyPage, url.searchParams.get('section') || undefined);
        if (legacyPage.startsWith('faculty:')) url.search = '';
        else {
          url.searchParams.delete('page');
          if (isFacultySectionPage(legacyPage)) url.searchParams.delete('section');
        }
        anchor.setAttribute('href', `${url.pathname}${url.search}${url.hash}`);
      });
    };

    cleanPageLinks();
    const observer = new MutationObserver(cleanPageLinks);
    observer.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['href'] });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let cancelled = false;

    const loadPublishedContent = async () => {
      try {
        const response = await fetch('/api/published-pages', { cache: 'no-store' });
        if (!response.ok) throw new Error('Could not load published pages');
        const store = await response.json();
        if (cancelled) return;

        const currentUrl = new URL(window.location.href);
        const legacyPage = currentUrl.searchParams.get('page');
        const pathPage = decodeURIComponent(currentUrl.pathname.replace(/^\/+|\/+$/g, ''));
        const facultyPath = pathPage.match(/^faculty\/([^/]+)\/(.+)$/);
        const facultySectionPath = pathPage.match(/^([^/]+)\/([^/]+)$/);
        const routeTarget = facultyPath
          ? `faculty:${facultyPath[1]}:${facultyPath[2].replace(/\//g, ':')}`
          : facultySectionPath && isFacultySectionPage(facultySectionPath[1])
            ? facultySectionPath[1]
            : pathPage;
        const admissionPath = routeTarget.match(/^admissions\/([^/]+)$/);
        const eventPath = routeTarget.match(/^events\/([^/]+)$/);
        const requestedPage = legacyPage || (admissionPath || eventPath ? null : routeTarget) || null;
        if (admissionPath && !legacyPage) setCurrentAdmissionsView(decodeURIComponent(admissionPath[1]));
        if (eventPath && !legacyPage) setCurrentEventView(decodeURIComponent(eventPath[1]));
        if (legacyPage) {
          currentUrl.pathname = pageTargetPath(legacyPage, currentUrl.searchParams.get('section') || undefined);
          if (legacyPage.startsWith('faculty:')) currentUrl.search = '';
          else {
            currentUrl.searchParams.delete('page');
            if (isFacultySectionPage(legacyPage)) currentUrl.searchParams.delete('section');
          }
          window.history.replaceState(window.history.state, '', `${currentUrl.pathname}${currentUrl.search}${currentUrl.hash}`);
        } else if (pathPage.startsWith('faculty:')) {
          currentUrl.pathname = pageTargetPath(pathPage);
          window.history.replaceState(window.history.state, '', `${currentUrl.pathname}${currentUrl.search}${currentUrl.hash}`);
        } else if (isFacultySectionPage(pathPage) && currentUrl.searchParams.has('section')) {
          currentUrl.pathname = pageTargetPath(pathPage, currentUrl.searchParams.get('section') || undefined);
          currentUrl.searchParams.delete('section');
          window.history.replaceState(window.history.state, '', `${currentUrl.pathname}${currentUrl.search}${currentUrl.hash}`);
        } else if (facultyPath && currentUrl.search) {
          currentUrl.search = '';
          window.history.replaceState(window.history.state, '', `${currentUrl.pathname}${currentUrl.hash}`);
        }
        const targetPage = requestedPage || 'home';
        if (targetPage.startsWith('faculty:fac-health:') && targetPage.split(':').includes('health-pharmacy')) {
          window.location.replace('/?page=pharmacy-department' + (targetPage.split(':').includes('staff') ? '&section=faculty-staff' : ''));
          return;
        }
        if (targetPage.startsWith('faculty:fac-vet:') && targetPage.split(':').some(p => p === 'vet-physio' || p === 'vet-physiology')) {
          window.location.replace('/?page=physiology-pharmacology' + (targetPage.split(':').includes('staff') ? '&section=faculty-staff' : ''));
          return;
        }
        if (targetPage.startsWith('faculty:fac-vet:') && targetPage.split(':').includes('vet-microbiology')) {
          window.location.replace('/?page=microbiology-institute' + (targetPage.split(':').includes('staff') ? '&section=faculty-staff' : ''));
          return;
        }
        if (targetPage.startsWith('faculty:fac-social:') && targetPage.split(':').some(part => part.startsWith('soc-ibms'))) {
          const part = targetPage.split(':').find(p => p.startsWith('soc-ibms')) || '';
          const section = part.endsWith('-director') ? 'director' : part.endsWith('-visiting') ? 'visiting' : part.endsWith('-staff') || targetPage.split(':').includes('staff') ? 'faculty-staff' : 'overview';
          window.location.replace('/?page=business-management-sciences&section=' + section);
          return;
        }
        if (targetPage.startsWith('faculty:fac-social:') && targetPage.split(':').some(p => p === 'soc-iare' || p.startsWith('soc-iare-'))) {
          const parts = targetPage.split(':');
          const section = parts.includes('soc-iare-director') ? 'director' : parts.includes('soc-iare-objectives') ? 'objectives' : parts.includes('soc-iare-programs') ? 'educational-programs' : parts.includes('soc-iare-staff') || parts.includes('staff') ? 'faculty-staff' : 'overview';
          window.location.replace('/?page=agricultural-resource-economics&section=' + section);
          return;
        }
        if (targetPage.startsWith('faculty:fac-social:') && targetPage.split(':').some(p => p === 'soc-iaeerd' || p.startsWith('soc-ext-'))) {
          const parts = targetPage.split(':');
          const section = parts.includes('soc-ext-director') ? 'director' : parts.includes('soc-ext-staff') || parts.includes('staff') ? 'faculty-staff' : parts.includes('soc-ext-courses') ? 'course-contents' : 'overview';
          window.location.replace('/?page=agricultural-extension&section=' + section);
          return;
        }
        if (targetPage.startsWith('faculty:fac-food:') && targetPage.split(':').includes('food-nifsat')) {
          window.location.replace('/?page=food-science-institute' + (targetPage.split(':').includes('staff') ? '&section=faculty-staff' : ''));
          return;
        }
        if (targetPage.startsWith('faculty:fac-agri:') && targetPage.split(':').includes('soil-sciences')) {
          window.location.replace('/?page=soil-environmental-sciences' + (targetPage.split(':').includes('staff') ? '&section=faculty-staff' : ''));
          return;
        }
        if (targetPage.startsWith('faculty:fac-agri:') && targetPage.split(':').includes('horticulture')) {
          window.location.replace('/?page=horticultural-sciences');
          return;
        }
        setPublishedPageTarget(targetPage);
        setPublishedPageIndex(Object.fromEntries(
          (Array.isArray(store.pages) ? store.pages : [])
            .filter((entry: any) => entry?.targetPage && entry?.data)
            .map((entry: any) => [entry.targetPage, entry.data])
        ));
        setPublishedSiteHeader(store.chrome?.pageOverrides?.[targetPage]?.header?.data || store.chrome?.header?.data || null);
        setPublishedSiteFooter(store.chrome?.pageOverrides?.[targetPage]?.footer?.data || store.chrome?.footer?.data || null);
        setPublishedPillNavigationIndex(Object.fromEntries(
          Object.entries(store.chrome?.pageOverrides || {})
            .filter(([, override]: [string, any]) => override?.pillNavigation?.data)
            .map(([target, override]: [string, any]) => [target, override.pillNavigation.data])
        ));
        const page = (store.pages || []).find((entry: any) => entry.targetPage === targetPage);
        const pagePillNavigation = store.chrome?.pageOverrides?.[targetPage]?.pillNavigation?.data;
        if (page?.data) {
          setPublishedPageData(page.data);
        } else if (requestedPage && targetPage.startsWith('faculty:')) {
          const targetParts = targetPage.split(':');
          setCurrentFacultyView(targetParts[1] || 'fac-agri');
          setFacultyInitialSection((targetParts[2] === 'unit' ? targetParts[3] : targetParts[2] || 'overview') as FacultySection);
          setFacultyInitialSubView((targetParts[2] === 'unit' ? targetParts[4] : undefined) as DepartmentSubView | undefined);
        } else if (requestedPage && targetPage !== 'controller-examinations' && targetPage !== 'public-relations' && targetPage !== 'public-relations-sops' && targetPage !== 'press-publications' && targetPage !== 'itrcdb' && targetPage !== 'graduate-studies' && targetPage !== 'procurement-inventory' && targetPage !== 'student-affairs' && targetPage !== 'external-linkages' && targetPage !== 'sports' && targetPage !== 'farms' && targetPage !== 'water-management-research-centre' && targetPage !== 'professional-training' && targetPage !== 'cabb' && targetPage !== 'community-college' && targetPage !== 'toba-tek-singh' && targetPage !== 'depalpur' && targetPage !== 'rti' && targetPage !== 'annual-reports' && targetPage !== 'campus-news' && targetPage !== 'agromet-bulletin' && targetPage !== 'news-and-events' && targetPage !== 'news-detail' && targetPage !== 'journals' && targetPage !== 'sustainability-policy' && targetPage !== 'downloads' && targetPage !== 'faculty-staff' && targetPage !== 'jobs' && targetPage !== 'outreach' && targetPage !== 'dfaua' && targetPage !== 'planning-development' && targetPage !== 'monitoring-evaluation' && targetPage !== 'business-incubation' && targetPage !== 'quality-enhancement-cell' && targetPage !== 'senior-tutor-office' && targetPage !== 'foreign-students-advisor' && targetPage !== 'act-statues-rules' && targetPage !== 'former-vice-chancellors' && targetPage !== 'microbiology-institute' && targetPage !== 'business-management-sciences' && targetPage !== 'agricultural-resource-economics' && targetPage !== 'pharmacy-department' && targetPage !== 'physiology-pharmacology' && targetPage !== 'agricultural-extension' && targetPage !== 'food-science-institute' && targetPage !== 'soil-environmental-sciences' && targetPage !== 'horticultural-sciences' && targetPage !== 'human-resource-office' && targetPage !== 'academics-office' && targetPage !== 'treasurer-office' && targetPage !== 'registrar-office' && targetPage !== 'pro-vice-chancellor-office' && targetPage !== 'vice-chancellor-office' && targetPage !== 'undergraduate-merit-lists' && !pagePillNavigation) {
          setPublishedPageNotFound(true);
        }
      } catch (error) {
        console.error('Could not load published university pages:', error);
      } finally {
        if (!cancelled) setPublishedPageLoading(false);
      }
    };

    loadPublishedContent();
    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    if (publishedPageLoading || publishedPageTarget !== 'home') return;
    const sectionId = new URLSearchParams(window.location.search).get('section');
    if (!sectionId) return;
    const timer = window.setTimeout(() => {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 0);
    return () => window.clearTimeout(timer);
  }, [publishedPageLoading, publishedPageTarget]);

  const handleOpenCalculator = (programId?: string) => {
    setCalculatorProgramId(programId);
    setIsCalculatorOpen(true);
  };

  const handleSelectFaculty = (facultyId: string, section?: string) => {
    if (facultyId === 'fac-social' && (section === 'soc-iare' || section?.startsWith('soc-iare-'))) {
      const target = section === 'soc-iare-director' ? 'director' : section === 'soc-iare-objectives' ? 'objectives' : section === 'soc-iare-programs' ? 'educational-programs' : section === 'soc-iare-staff' ? 'faculty-staff' : 'overview';
      window.location.assign('/?page=agricultural-resource-economics&section=' + target);
      return;
    }
    if (facultyId === 'fac-health' && section === 'health-pharmacy') {
      window.location.assign('/?page=pharmacy-department');
      return;
    }
    if (facultyId === 'fac-vet' && (section === 'vet-physio' || section === 'vet-physiology')) {
      window.location.assign('/?page=physiology-pharmacology');
      return;
    }
    if (facultyId === 'fac-social' && (section === 'soc-iaeerd' || section?.startsWith('soc-ext-'))) {
      const target = section === 'soc-ext-director' ? 'director' : section === 'soc-ext-staff' ? 'faculty-staff' : section === 'soc-ext-courses' ? 'course-contents' : 'overview';
      window.location.assign('/?page=agricultural-extension&section=' + target);
      return;
    }
    if (facultyId === 'fac-food' && section === 'food-nifsat') {
      window.location.assign('/?page=food-science-institute');
      return;
    }
    if (facultyId === 'fac-vet' && section === 'vet-microbiology') {
      window.location.assign('/?page=microbiology-institute');
      return;
    }
    if (facultyId === 'fac-social' && section?.startsWith('soc-ibms')) {
      const target = section.endsWith('-director') ? 'director' : section.endsWith('-visiting') ? 'visiting' : section.endsWith('-staff') ? 'faculty-staff' : 'overview';
      window.location.assign('/?page=business-management-sciences&section=' + target);
      return;
    }
    if (facultyId === 'fac-agri' && section === 'soil-sciences') {
      window.location.assign('/?page=soil-environmental-sciences');
      return;
    }
    if (facultyId === 'fac-agri' && section === 'horticulture') {
      window.location.assign('/?page=horticultural-sciences');
      return;
    }
    setSelectedFacultyFilter(facultyId);
    setPublishedPageTarget('home');
    setPublishedPageData(null);
    setPublishedPageNotFound(false);
    setCurrentFacultyView(facultyId);
    setCurrentEventView(null);
    setCurrentAdmissionsView(null);
    const nextUrl = new URL(window.location.href);
    nextUrl.pathname = pageTargetPath(`faculty:${facultyId}:${section || 'overview'}`);
    nextUrl.search = '';
    nextUrl.hash = '';
    window.history.replaceState(null, '', `${nextUrl.pathname}${nextUrl.search}`);
    if (section) {
      setFacultyInitialSection(section as FacultySection);
    } else {
      setFacultyInitialSection('overview');
    }
    setFacultyInitialSubView('overview');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectEvent = (eventId: string) => {
    setPublishedPageTarget('home');
    setPublishedPageData(null);
    setPublishedPageNotFound(false);
    setCurrentEventView(eventId);
    setCurrentFacultyView(null);
    setCurrentAdmissionsView(null);
    window.history.pushState({}, '', `/events/${encodeURIComponent(eventId)}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateAdmissions = (category: AdmissionCategory) => {
    setPublishedPageTarget('home');
    setPublishedPageData(null);
    setPublishedPageNotFound(false);
    setCurrentAdmissionsView(category);
    setCurrentFacultyView(null);
    setCurrentEventView(null);
    const admissionsUrl = new URL(window.location.href);
    admissionsUrl.pathname = `/admissions/${encodeURIComponent(category)}`;
    admissionsUrl.search = '';
    admissionsUrl.hash = '';
    window.history.pushState({}, '', `${admissionsUrl.pathname}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenMeritLists = () => {
    setPublishedPageData(null);
    setPublishedPageNotFound(false);
    setPublishedPageTarget('undergraduate-merit-lists');
    setCurrentAdmissionsView(null);
    setCurrentFacultyView(null);
    setCurrentEventView(null);
    const nextUrl = new URL(window.location.href);
    nextUrl.pathname = '/undergraduate-merit-lists';
    nextUrl.search = '';
    nextUrl.hash = '';
    window.history.pushState({}, '', nextUrl.pathname);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackFromMeritLists = () => {
    setPublishedPageTarget('home');
    setPublishedPageData(null);
    setCurrentAdmissionsView('undergraduate');
    const admissionsUrl = new URL(window.location.href);
    admissionsUrl.pathname = '/admissions/undergraduate';
    admissionsUrl.search = '';
    admissionsUrl.hash = '';
    window.history.pushState({}, '', admissionsUrl.pathname);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToEvents = () => {
    setCurrentEventView(null);
    setCurrentAdmissionsView(null);
    window.history.pushState({}, '', '/');
    setTimeout(() => {
      const eventsSection =
        document.getElementById('events') ||
        document.getElementById('campus-events') ||
        document.getElementById('latest-events');
      if (eventsSection) {
        eventsSection.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }, 50);
  };

  const handleNavigateHome = () => {
    setCurrentFacultyView(null);
    setCurrentEventView(null);
    setCurrentAdmissionsView(null);
    setCurrentCmsView(null);
    setPublishedPageData(null);
    setPublishedPageNotFound(false);
    setPublishedPageTarget('home');
    setFacultyInitialSection(undefined);
    setFacultyInitialSubView(undefined);
    const homeUrl = new URL(window.location.href);
    homeUrl.pathname = '/';
    homeUrl.search = '';
    homeUrl.hash = '';
    window.history.pushState({}, '', homeUrl.pathname);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleExplorePrograms = () => {
    if (currentFacultyView || currentEventView || currentAdmissionsView) {
      setCurrentFacultyView(null);
      setCurrentEventView(null);
      setCurrentAdmissionsView(null);
    }
    setTimeout(() => {
      const progSec = document.getElementById('explore-uaf') || document.getElementById('about');
      if (progSec) {
        progSec.scrollIntoView({ behavior: 'smooth' });
      }
    }, 50);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentUserState(null);
    setCurrentCmsView(null);
  };

  // ========================================================
  // VIEW: SUPER ADMIN REVIEW & APPROVAL DASHBOARD
  // ========================================================
  if (currentCmsView === 'admin_dashboard' && currentUser) {
    return (
      <AdminApprovalDashboard
        currentUser={currentUser}
        onOpenStudio={(initialData) => {
          if (initialData) setStudioPageData(initialData);
          setCurrentCmsView('page_studio');
        }}
        onExitDashboard={() => setCurrentCmsView(null)}
      />
    );
  }

  // ========================================================
  // VIEW: UAF DEPARTMENT PAGE STUDIO (VISUAL BUILDER)
  // ========================================================
  if (currentCmsView === 'page_studio') {
    return (
      <AdminBuilder
        pageData={studioPageData}
        setPageData={setStudioPageData}
        onSwitchToPublic={() => setCurrentCmsView('public_preview')}
        onExitStudio={() => setCurrentCmsView(currentUser?.role === 'super_admin' ? 'admin_dashboard' : null)}
        currentUser={currentUser || SUPER_ADMIN_USER}
      />
    );
  }

  // ========================================================
  // VIEW: PUBLIC CONVERTED UI VIEWER (JSON to Real UI)
  // ========================================================
  if (currentCmsView === 'public_preview') {
    return (
      <PublicUserPanel
        pageData={studioPageData}
        setPageData={setStudioPageData}
        onSwitchToAdmin={() => setCurrentCmsView('page_studio')}
        departmentName={currentUser?.departmentName}
      />
    );
  }

  if (publishedPageLoading) {
    return <div className="min-h-screen flex items-center justify-center bg-white text-stone-700">Loading university website…</div>;
  }

  if (publishedPageNotFound) {
    return <div className="min-h-screen flex items-center justify-center bg-white text-stone-700">This published page could not be found.</div>;
  }

  if (publishedPageTarget === 'controller-examinations') {
    return <div className="min-h-screen w-full overflow-x-hidden bg-white">
      {publishedSiteHeader ? <PublishedSiteHeader
        data={publishedSiteHeader}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenAdvisor={() => setIsAdvisorOpen(true)}
        onOpenCalculator={() => handleOpenCalculator()}
        onNavigateHome={handleNavigateHome}
        onSelectFaculty={handleSelectFaculty}
        onNavigateAdmissions={handleNavigateAdmissions}
        onOpenAuthModal={() => setIsAuthModalOpen(true)}
      /> : <Header
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenAdvisor={() => setIsAdvisorOpen(true)}
        onOpenCalculator={() => handleOpenCalculator()}
        onOpenAppointment={() => setIsAppointmentOpen(true)}
        onSelectFaculty={handleSelectFaculty}
        onNavigateHome={handleNavigateHome}
        onNavigateAdmissions={handleNavigateAdmissions}
        currentUser={currentUser}
        onOpenAuthModal={() => setIsAuthModalOpen(true)}
        onOpenAdminDashboard={() => setCurrentCmsView('admin_dashboard')}
        onOpenDepartmentStudio={() => setCurrentCmsView('page_studio')}
        onOpenFacultyManager={() => setIsFacultyManagerOpen(true)}
      />}
      <ControllerExaminationsPage initialSection={new URLSearchParams(window.location.search).get('section') || undefined} />
      {(publishedSiteFooter ? <PublishedSiteFooter data={publishedSiteFooter} onOpenCalculator={() => handleOpenCalculator()} onOpenAdvisor={() => setIsAdvisorOpen(true)} /> : <Footer
        onOpenCalculator={() => handleOpenCalculator()}
        onOpenAdvisor={() => setIsAdvisorOpen(true)}
        onOpenAppointment={() => setIsAppointmentOpen(true)}
      />)}
      <BuilderLoginModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} />
      <ScheduleAppointmentModal isOpen={isAppointmentOpen} onClose={() => setIsAppointmentOpen(false)} />
      <AdmissionEligibilityCalculatorModal isOpen={isCalculatorOpen} onClose={() => setIsCalculatorOpen(false)} onOpenAdvisor={() => setIsAdvisorOpen(true)} initialProgramId={calculatorProgramId} />
      <UAFVirtualAdvisorModal isOpen={isAdvisorOpen} onClose={() => setIsAdvisorOpen(false)} onOpenCalculator={() => handleOpenCalculator()} onOpenAppointment={() => setIsAppointmentOpen(true)} />
      <QuickSearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} onSelectProgram={(programId) => handleOpenCalculator(programId)} />
      <FacultyManagerModal isOpen={isFacultyManagerOpen} onClose={() => setIsFacultyManagerOpen(false)} />
    </div>;
  }

  if (publishedPageTarget === 'microbiology-institute' || publishedPageTarget === 'business-management-sciences' || publishedPageTarget === 'agricultural-resource-economics' || publishedPageTarget === 'pharmacy-department' || publishedPageTarget === 'physiology-pharmacology' || publishedPageTarget === 'agricultural-extension' || publishedPageTarget === 'food-science-institute' || publishedPageTarget === 'soil-environmental-sciences' || publishedPageTarget === 'horticultural-sciences' || publishedPageTarget === 'human-resource-office' || publishedPageTarget === 'academics-office' || publishedPageTarget === 'treasurer-office' || publishedPageTarget === 'registrar-office' || publishedPageTarget === 'pro-vice-chancellor-office' || publishedPageTarget === 'vice-chancellor-office' || publishedPageTarget === 'undergraduate-merit-lists' || publishedPageTarget === 'public-relations' || publishedPageTarget === 'public-relations-sops' || publishedPageTarget === 'press-publications' || publishedPageTarget === 'itrcdb' || publishedPageTarget === 'graduate-studies' || publishedPageTarget === 'procurement-inventory' || publishedPageTarget === 'student-affairs' || publishedPageTarget === 'external-linkages' || publishedPageTarget === 'sports' || publishedPageTarget === 'farms' || publishedPageTarget === 'water-management-research-centre' || publishedPageTarget === 'professional-training' || publishedPageTarget === 'cabb' || publishedPageTarget === 'community-college' || publishedPageTarget === 'toba-tek-singh' || publishedPageTarget === 'depalpur' || publishedPageTarget === 'rti' || publishedPageTarget === 'annual-reports' || publishedPageTarget === 'campus-news' || publishedPageTarget === 'agromet-bulletin' || publishedPageTarget === 'news-and-events' || publishedPageTarget === 'news-detail' || publishedPageTarget === 'journals' || publishedPageTarget === 'sustainability-policy' || publishedPageTarget === 'downloads' || publishedPageTarget === 'faculty-staff' || publishedPageTarget === 'jobs' || publishedPageTarget === 'outreach' || publishedPageTarget === 'dfaua' || publishedPageTarget === 'planning-development' || publishedPageTarget === 'monitoring-evaluation' || publishedPageTarget === 'business-incubation' || publishedPageTarget === 'quality-enhancement-cell' || publishedPageTarget === 'senior-tutor-office' || publishedPageTarget === 'foreign-students-advisor' || publishedPageTarget === 'act-statues-rules' || publishedPageTarget === 'former-vice-chancellors') {
    return <div className="min-h-screen w-full overflow-x-hidden bg-white">
      {publishedSiteHeader ? <PublishedSiteHeader
        data={publishedSiteHeader}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenAdvisor={() => setIsAdvisorOpen(true)}
        onOpenCalculator={() => handleOpenCalculator()}
        onNavigateHome={handleNavigateHome}
        onSelectFaculty={handleSelectFaculty}
        onNavigateAdmissions={handleNavigateAdmissions}
        onOpenAuthModal={() => setIsAuthModalOpen(true)}
      /> : <Header
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenAdvisor={() => setIsAdvisorOpen(true)}
        onOpenCalculator={() => handleOpenCalculator()}
        onOpenAppointment={() => setIsAppointmentOpen(true)}
        onSelectFaculty={handleSelectFaculty}
        onNavigateHome={handleNavigateHome}
        onNavigateAdmissions={handleNavigateAdmissions}
        currentUser={currentUser}
        onOpenAuthModal={() => setIsAuthModalOpen(true)}
        onOpenAdminDashboard={() => setCurrentCmsView('admin_dashboard')}
        onOpenDepartmentStudio={() => setCurrentCmsView('page_studio')}
        onOpenFacultyManager={() => setIsFacultyManagerOpen(true)}
      />}
      {publishedPageTarget === 'microbiology-institute'
        ? <MicrobiologyInstitutePage />
        : publishedPageTarget === 'business-management-sciences'
        ? <BusinessManagementPage />
        : publishedPageTarget === 'agricultural-resource-economics'
        ? <ResourceEconomicsPage />
        : publishedPageTarget === 'pharmacy-department'
        ? <PharmacyDepartmentPage />
        : publishedPageTarget === 'physiology-pharmacology'
        ? <PhysiologyInstitutePage />
        : publishedPageTarget === 'agricultural-extension'
        ? <AgriculturalExtensionPage />
        : publishedPageTarget === 'food-science-institute'
        ? <FoodScienceInstitutePage />
        : publishedPageTarget === 'soil-environmental-sciences'
        ? <SoilInstitutePage />
        : publishedPageTarget === 'horticultural-sciences'
        ? <HorticultureInstitutePage />
        : publishedPageTarget === 'human-resource-office'
        ? <HumanResourceOfficePage />
        : publishedPageTarget === 'academics-office'
        ? <AcademicsOfficePage />
        : publishedPageTarget === 'treasurer-office'
        ? <TreasurerOfficePage />
        : publishedPageTarget === 'registrar-office'
        ? <RegistrarOfficePage />
        : publishedPageTarget === 'pro-vice-chancellor-office'
        ? <ProViceChancellorOfficePage />
        : publishedPageTarget === 'vice-chancellor-office'
        ? <ViceChancellorOfficePage />
        : publishedPageTarget === 'undergraduate-merit-lists'
        ? <UndergraduateMeritListsPage onBack={handleBackFromMeritLists} />
        : publishedPageTarget === 'act-statues-rules'
        ? <UniversityStatutesPage />
        : publishedPageTarget === 'news-detail'
        ? <NewsDetailPage
          storyId={new URLSearchParams(window.location.search).get('id') || ''}
          title={new URLSearchParams(window.location.search).get('title') || ''}
          date={new URLSearchParams(window.location.search).get('date') || ''}
          summary={new URLSearchParams(window.location.search).get('summary') || ''}
        />
        : publishedPageTarget === 'former-vice-chancellors'
        ? <FormerViceChancellorsPage />
        : publishedPageTarget === 'foreign-students-advisor'
        ? <ForeignStudentsAdvisorPage initialSection={new URLSearchParams(window.location.search).get('section') || undefined} />
        : publishedPageTarget === 'senior-tutor-office'
        ? <SeniorTutorOfficePage initialSection={new URLSearchParams(window.location.search).get('section') || undefined} />
        : publishedPageTarget === 'quality-enhancement-cell'
        ? <QualityEnhancementPage initialSection={new URLSearchParams(window.location.search).get('section') || undefined} />
        : publishedPageTarget === 'business-incubation'
        ? <BusinessIncubationPage initialSection={new URLSearchParams(window.location.search).get('section') || undefined} />
        : publishedPageTarget === 'monitoring-evaluation'
        ? <MonitoringEvaluationPage initialSection={new URLSearchParams(window.location.search).get('section') || undefined} />
        : publishedPageTarget === 'planning-development'
        ? <PlanningDevelopmentPage />
        : publishedPageTarget === 'dfaua'
        ? <FinancialAssistancePage initialSection={new URLSearchParams(window.location.search).get('section') || undefined} />
        : publishedPageTarget === 'outreach'
        ? <OutreachPage initialSection={new URLSearchParams(window.location.search).get('section') || undefined} />
        : publishedPageTarget === 'toba-tek-singh'
        ? <TobaTekSinghPage initialSection={new URLSearchParams(window.location.search).get('section') || undefined} />
        : publishedPageTarget === 'depalpur'
        ? <DepalpurCampusPage initialSection={new URLSearchParams(window.location.search).get('section') || undefined} />
        : publishedPageTarget === 'rti'
        ? <RTIPage />
        : publishedPageTarget === 'annual-reports'
        ? <AnnualReportsPage />
        : publishedPageTarget === 'campus-news'
        ? <CampusNewsPage />
        : publishedPageTarget === 'agromet-bulletin'
        ? <AgrometBulletinPage />
        : publishedPageTarget === 'news-and-events'
        ? <NewsAndEventsPage />
        : publishedPageTarget === 'journals'
        ? <JournalsPage />
        : publishedPageTarget === 'sustainability-policy'
        ? <SustainabilityPolicyPage />
        : publishedPageTarget === 'downloads'
        ? <DownloadsPage />
        : publishedPageTarget === 'faculty-staff'
        ? <FacultyStaffPage />
        : publishedPageTarget === 'jobs'
        ? <JobsPage />
        : publishedPageTarget === 'community-college'
        ? <CommunityCollegePage initialSection={new URLSearchParams(window.location.search).get('section') || undefined} />
        : publishedPageTarget === 'cabb'
        ? <CABBPage initialSection={new URLSearchParams(window.location.search).get('section') || undefined} />
        : publishedPageTarget === 'water-management-research-centre'
        ? <WaterManagementResearchCentrePage initialSection={new URLSearchParams(window.location.search).get('section') || undefined} />
        : publishedPageTarget === 'professional-training'
        ? <ProfessionalTrainingPage />
        : publishedPageTarget === 'farms'
        ? <FarmsPage initialSection={new URLSearchParams(window.location.search).get('section') || undefined} />
        : publishedPageTarget === 'sports'
        ? <SportsPage initialSection={new URLSearchParams(window.location.search).get('section') || undefined} />
        : publishedPageTarget === 'external-linkages'
        ? <ExternalLinkagesPage initialSection={new URLSearchParams(window.location.search).get('section') || undefined} />
        : publishedPageTarget === 'student-affairs'
        ? <StudentAffairsPage initialSection={new URLSearchParams(window.location.search).get('section') || undefined} />
        : publishedPageTarget === 'procurement-inventory'
        ? <ProcurementInventoryPage initialSection={new URLSearchParams(window.location.search).get('section') || undefined} />
        : publishedPageTarget === 'graduate-studies'
        ? <GraduateStudiesPage initialSection={new URLSearchParams(window.location.search).get('section') || undefined} />
        : publishedPageTarget === 'itrcdb'
        ? <ITRCDBPage initialSection={new URLSearchParams(window.location.search).get('section') || undefined} />
        : publishedPageTarget === 'press-publications'
        ? <PressPublicationsPage
          initialSection={new URLSearchParams(window.location.search).get('section') || undefined}
          initialDepartment={new URLSearchParams(window.location.search).get('department') || undefined}
        />
        : <PublicRelationsPage initialSection={publishedPageTarget === 'public-relations-sops' ? 'sops' : new URLSearchParams(window.location.search).get('section') || undefined} />}
      {publishedSiteFooter ? <PublishedSiteFooter data={publishedSiteFooter} onOpenCalculator={() => handleOpenCalculator()} onOpenAdvisor={() => setIsAdvisorOpen(true)} /> : <Footer
        onOpenCalculator={() => handleOpenCalculator()}
        onOpenAdvisor={() => setIsAdvisorOpen(true)}
        onOpenAppointment={() => setIsAppointmentOpen(true)}
      />}
      <BuilderLoginModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} />
      <ScheduleAppointmentModal isOpen={isAppointmentOpen} onClose={() => setIsAppointmentOpen(false)} />
      <AdmissionEligibilityCalculatorModal isOpen={isCalculatorOpen} onClose={() => setIsCalculatorOpen(false)} onOpenAdvisor={() => setIsAdvisorOpen(true)} initialProgramId={calculatorProgramId} />
      <UAFVirtualAdvisorModal isOpen={isAdvisorOpen} onClose={() => setIsAdvisorOpen(false)} onOpenCalculator={() => handleOpenCalculator()} onOpenAppointment={() => setIsAppointmentOpen(true)} />
      <QuickSearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} onSelectProgram={(programId) => handleOpenCalculator(programId)} />
      <FacultyManagerModal isOpen={isFacultyManagerOpen} onClose={() => setIsFacultyManagerOpen(false)} />
    </div>;
  }

  if (publishedPageData && publishedPageTarget.startsWith('faculty:')) {
    const targetParts = publishedPageTarget.split(':');
    const facultyId = targetParts[1] || 'fac-agri';
    const targetSection = targetParts[2] === 'unit' ? targetParts[3] : targetParts[2];
    const targetSubView = targetParts[2] === 'unit' ? targetParts[4] : undefined;
    const initialSection = (targetSection || publishedPageData.meta?.departmentSection || 'overview') as FacultySection;
    return <div className="min-h-screen w-full overflow-x-hidden bg-white">
      <FacultyPortalPage
        currentFacultyId={facultyId}
        initialSection={initialSection}
        initialDepartmentSubView={targetSubView as DepartmentSubView}
        onNavigateHome={handleNavigateHome}
        onSelectFaculty={(id) => handleSelectFaculty(id, 'overview')}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenAdvisor={() => setIsAdvisorOpen(true)}
        onOpenCalculator={() => handleOpenCalculator()}
        onOpenAppointment={() => setIsAppointmentOpen(true)}
        onOpenAuthModal={() => setIsAuthModalOpen(true)}
        onNavigateAdmissions={handleNavigateAdmissions}
        publishedSiteHeader={publishedSiteHeader}
        publishedPageContent={publishedPageData}
        publishedPages={publishedPageIndex}
        publishedPillNavigationIndex={publishedPillNavigationIndex}
      />
      {publishedSiteFooter ? <PublishedSiteFooter data={publishedSiteFooter} onOpenCalculator={() => handleOpenCalculator()} onOpenAdvisor={() => setIsAdvisorOpen(true)} /> : <Footer
        onOpenCalculator={() => handleOpenCalculator()}
        onOpenAdvisor={() => setIsAdvisorOpen(true)}
        onOpenAppointment={() => setIsAppointmentOpen(true)}
      />}
      <BuilderLoginModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} />
    </div>;
  }

  if (publishedPageData) {
    return (
      <div className="min-h-screen w-full overflow-x-hidden bg-white">
        {publishedSiteHeader && <PublishedSiteHeader data={publishedSiteHeader} onOpenAuthModal={() => setIsAuthModalOpen(true)} />}
        <PublicUserPanel pageData={publishedPageData} setPageData={() => {}} onSwitchToAdmin={() => {}} />
        {publishedSiteFooter && <PublishedSiteFooter data={publishedSiteFooter} onOpenCalculator={() => handleOpenCalculator()} onOpenAdvisor={() => setIsAdvisorOpen(true)} />}
        <BuilderLoginModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} />
      </div>
    );
  }

  // ========================================================
  // MAIN UAF WEBSITE VIEW
  // ========================================================
  return (
    <div className="min-h-screen w-full max-w-full overflow-x-hidden bg-white text-stone-900 font-sans selection:bg-[#163887] selection:text-white flex flex-col">
      {showWelcomeSplash && (
        <div role="status" aria-live="polite" aria-label="Welcome to the University of Agriculture, Faisalabad" className={`fixed inset-0 z-[200] flex flex-col items-center justify-center bg-[#071b2d] px-6 text-center text-white transition-opacity duration-500 ease-out ${welcomeSplashFading ? 'opacity-0' : 'opacity-100'}`}>
          <img src="/uaf_logo.jpg" alt="University of Agriculture, Faisalabad emblem" className={`mb-6 h-36 w-36 rounded-full border-4 border-[#e8a62a] bg-white object-contain shadow-2xl transition-all duration-500 ease-out sm:h-44 sm:w-44 ${welcomeSplashReady ? 'translate-y-0 scale-100 opacity-100' : 'translate-y-3 scale-95 opacity-0'}`} />
          <p style={{ transitionDelay: '120ms' }} className={`text-xs font-bold uppercase tracking-[0.24em] text-[#e8a62a] transition-all duration-500 ease-out ${welcomeSplashReady ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'}`}>University of Agriculture, Faisalabad</p>
          <h1 style={{ transitionDelay: '240ms' }} className={`mt-3 font-serif-heading text-3xl font-bold transition-all duration-500 ease-out sm:text-5xl ${welcomeSplashReady ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'}`}>Welcome to UAF</h1>
          <p style={{ transitionDelay: '360ms' }} className={`mt-3 max-w-xl text-sm text-blue-100 transition-all duration-500 ease-out sm:text-base ${welcomeSplashReady ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'}`}>A place for learning, research, and growth since 1906.</p>
        </div>
      )}
      {/* 1. Main University Header with CMS Portal Buttons & Auth */}
      {!currentFacultyView && (publishedSiteHeader ? <PublishedSiteHeader
        data={publishedSiteHeader}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenAdvisor={() => setIsAdvisorOpen(true)}
        onOpenCalculator={() => handleOpenCalculator()}
        onNavigateHome={handleNavigateHome}
        onSelectFaculty={handleSelectFaculty}
        onNavigateAdmissions={handleNavigateAdmissions}
        onOpenAuthModal={() => setIsAuthModalOpen(true)}
      /> : (
        <Header
          onOpenSearch={() => setIsSearchOpen(true)}
          onOpenAdvisor={() => setIsAdvisorOpen(true)}
          onOpenCalculator={() => handleOpenCalculator()}
          onOpenAppointment={() => setIsAppointmentOpen(true)}
          onSelectFaculty={handleSelectFaculty}
          onNavigateHome={handleNavigateHome}
          onNavigateAdmissions={handleNavigateAdmissions}
          currentUser={currentUser}
          onOpenAuthModal={() => setIsAuthModalOpen(true)}
          onOpenAdminDashboard={() => setCurrentCmsView('admin_dashboard')}
          onOpenDepartmentStudio={() => setCurrentCmsView('page_studio')}
          onOpenFacultyManager={() => setIsFacultyManagerOpen(true)}
          onLogout={handleLogout}
        />
      ))}

      <main className="flex-1 w-full max-w-full overflow-x-hidden">
        {/* A. If Admissions Detail View is selected, show AdmissionsDetailPage */}
        {currentAdmissionsView ? (
          <AdmissionsDetailPage
            key={currentAdmissionsView}
            initialCategory={currentAdmissionsView}
            onBack={handleNavigateHome}
            onOpenMeritLists={handleOpenMeritLists}
            onOpenCalculator={() => handleOpenCalculator()}
            onOpenAdvisor={() => setIsAdvisorOpen(true)}
          />
        ) : currentEventView ? (
          /* B. If an event is selected, show the clean EventDetailPage */
          <EventDetailPage
            eventId={currentEventView}
            onNavigateHome={handleBackToEvents}
            onSelectEvent={handleSelectEvent}
          />
        ) : currentFacultyView ? (
          /* B. If a faculty is selected, show FacultyPortalPage (Design 2) */
          <FacultyPortalPage
            currentFacultyId={currentFacultyView}
            initialSection={facultyInitialSection}
            initialDepartmentSubView={facultyInitialSubView}
            onNavigateHome={handleNavigateHome}
            onSelectFaculty={(facId) => handleSelectFaculty(facId, 'overview')}
            onOpenSearch={() => setIsSearchOpen(true)}
            onOpenAdvisor={() => setIsAdvisorOpen(true)}
            onOpenCalculator={() => handleOpenCalculator()}
            onOpenAppointment={() => setIsAppointmentOpen(true)}
            onOpenAuthModal={() => setIsAuthModalOpen(true)}
            onNavigateAdmissions={handleNavigateAdmissions}
            publishedSiteHeader={publishedSiteHeader}
            publishedPages={publishedPageIndex}
            publishedPillNavigationIndex={publishedPillNavigationIndex}
          />
        ) : (
          /* C. Otherwise show Comprehensive Main University Landing Experience */
          <>
            {/* 2. Hero Section with renewed UAF architectural slider & quick action cards */}
            <HeroSection />

            {/* 3. Breaking News & 2026 Admissions Marquee Ticker (Placed right after Hero Section) */}
            <Marquee2026Ticker />

            {/* 4. Vision 2050 & Official Live Announcements Feed */}
            <VisionAndAnnouncementsSection
              onOpenCalculator={() => handleOpenCalculator()}
            />

            {/* 5. Vice Chancellor's Leadership Address & Appointment link */}
            <ViceChancellorMessageSection
              onOpenAppointmentModal={() => window.open('https://bookings.cloud.microsoft/book/ViceChancellorUAF@pern.onmicrosoft.com/s/WPAVUqvazU-frhK7rH1RvA2?ismsaljsauthenabled', '_blank', 'noopener,noreferrer')}
            />

            {/* 7. Bento Feature Grid - What will you discover at UAF */}
            <ExploreBentoSection
              onSelectFaculty={handleSelectFaculty}
            />

            {/* 9. Official Campus Events, Conferences & Academic Calendar */}
            <CampusEventsSection
              onOpenCalculator={() => handleOpenCalculator()}
              onSelectEvent={handleSelectEvent}
            />

            {/* 10. Official Admissions 2026-27 Gateway & Degree Programs Matrix */}
            <AdmissionsSection
              onOpenAdvisor={() => setIsAdvisorOpen(true)}
              onNavigateAdmissions={handleNavigateAdmissions}
            />

            {/* 11. University Administration, Leadership & Syndicates */}
            <AdministrationSection />
          </>
        )}
      </main>

      {/* 12. Comprehensive University Footer */}
      {publishedSiteFooter ? <PublishedSiteFooter data={publishedSiteFooter} onOpenCalculator={() => handleOpenCalculator()} onOpenAdvisor={() => setIsAdvisorOpen(true)} /> : <Footer
        onOpenCalculator={() => handleOpenCalculator()}
        onOpenAdvisor={() => setIsAdvisorOpen(true)}
        onOpenAppointment={() => setIsAppointmentOpen(true)}
      />}

      {/* =====================================================
          INTERACTIVE MODALS
      ====================================================== */}
      {/* 1. VC Appointment Booking Modal */}
      <ScheduleAppointmentModal
        isOpen={isAppointmentOpen}
        onClose={() => setIsAppointmentOpen(false)}
      />

      {/* 2. Merit Aggregate Calculator Modal (Official 30:30:40 Formula) */}
      <AdmissionEligibilityCalculatorModal
        isOpen={isCalculatorOpen}
        onClose={() => setIsCalculatorOpen(false)}
        onOpenAdvisor={() => setIsAdvisorOpen(true)}
        initialProgramId={calculatorProgramId}
      />

      {/* 3. UAF Virtual Advisor Chatbot */}
      <UAFVirtualAdvisorModal
        isOpen={isAdvisorOpen}
        onClose={() => setIsAdvisorOpen(false)}
        onOpenCalculator={() => handleOpenCalculator()}
        onOpenAppointment={() => setIsAppointmentOpen(true)}
      />

      {/* 4. Global Quick Search (⌘K / Ctrl+K) */}
      <QuickSearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectProgram={(progId) => handleOpenCalculator(progId)}
      />

      {/* 5. Portal Authentication Modal (Sign In with ridaparveen116@gmail.com) */}
      <BuilderLoginModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
      />

      {/* 6. Dynamic Faculty & Department Manager Modal (Accessible across site) */}
      <FacultyManagerModal
        isOpen={isFacultyManagerOpen}
        onClose={() => setIsFacultyManagerOpen(false)}
      />
    </div>
  );
}

export default function App() {
  return <><AppContent /><BackToTop /></>;
}
