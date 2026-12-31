'use client';

import React, { useState, useMemo } from 'react';
import {
  Search,
  FileText,
  Download,
  FolderOpen,
  BookOpen,
  HelpCircle,
  X,
  Sparkles,
  Clock
} from 'lucide-react';

export type AdmissionCategory = string;

export type AdmissionsTab = 'overview' | 'schemes' | 'question_bank';

interface AdmissionsDetailPageProps {
  initialCategory?: string;
  onBack: () => void;
  onOpenMeritLists: () => void;
  onOpenCalculator: () => void;
  onOpenAdvisor: () => void;
}

interface AdmissionNotice {
  id: string;
  title: string;
  date: string;
  badge: string;
  badgeColor?: string;
  isImportant?: boolean;
  actionLabel?: string;
  details: string;
  url?: string;
  downloadFilename?: string;
  subItems?: { name: string; url?: string; date?: string; quota?: string }[];
}

interface QuestionBankItem {
  id: string;
  subject: string;
  url: string;
}

export const AdmissionsDetailPage: React.FC<AdmissionsDetailPageProps> = ({
  initialCategory = 'undergraduate',
  onBack,
  onOpenMeritLists,
  onOpenCalculator,
  onOpenAdvisor
}) => {
  // Category can be undergraduate or postgraduate
  const [currentCategory, setCurrentCategory] = useState<'undergraduate' | 'postgraduate'>(
    initialCategory === 'postgraduate' ? 'postgraduate' : 'undergraduate'
  );

  const isPostgraduate = currentCategory === 'postgraduate';

  // Active Tab state
  const [activeTab, setActiveTab] = useState<AdmissionsTab>('overview');
  const [selectedNotice, setSelectedNotice] = useState<AdmissionNotice | null>(null);
  const [qbSearch, setQbSearch] = useState('');

  // Undergraduate notices and destinations listed on UAF's live admissions page.
  const UNDERGRAD_NOTICES: AdmissionNotice[] = useMemo(() => [
    { id: 'adm-01', title: 'Undergraduate Merit Lists 2026-2027', date: '2026-27', badge: 'Merit Lists', isImportant: true, actionLabel: 'View Merit Lists', url: 'https://web.uaf.edu.pk/Downloads/MeritListsView', details: 'Undergraduate merit lists for the 2026-27 session.' },
    { id: 'adm-02', title: 'Undergraduate Merit Fee Vouchers for Admission 2026-2027', date: '2026-27', badge: 'Fee Vouchers', actionLabel: 'Open Fee Vouchers', url: 'https://appserver1.uaf.edu.pk/', details: 'Fee voucher portal for undergraduate admissions.' },
    { id: 'adm-03', title: 'Online Application for Admission', date: '2026-27', badge: 'Application', isImportant: true, actionLabel: 'Apply Online', url: 'https://admissions.uaf.edu.pk/', details: 'Online undergraduate admission application portal.' },
    { id: 'adm-04', title: 'Result of three remaining Candidates (1st Entry Test) 05-07-2026', date: '05-07-2026', badge: 'Entry Test Result', actionLabel: 'Open Result', url: 'https://web.uaf.edu.pk/contents/admissions/un/2026/Result%20of%20three%20remaining%20Candidates%20(1st%20Entry%20Test)%2005-07-2026.pdf', details: 'Result notice for three remaining candidates from the first entry test.' },
    { id: 'adm-05', title: 'Result of Extended_Test2_V1(1) 9 Anomalies Cases', date: '2026', badge: 'Entry Test Result', actionLabel: 'Open Result', url: 'https://web.uaf.edu.pk/contents/admissions/un/2026/Result%20of%20Extended_Test2_V1(1)%209%20Anomalies%20Cases.pdf', details: 'Result notice for nine anomaly cases.' },
    { id: 'adm-06', title: 'Undergraduate Result of Second Entry Test held on 02-08-2026', date: '02-08-2026', badge: 'Entry Test Result', actionLabel: 'Open Result', url: 'https://web.uaf.edu.pk/UploadFiles/Announcements/d0121647-ccc2-44b7-b056-1cd6b7aa3303.pdf', details: 'Official result of the second undergraduate entry test.' },
    { id: 'adm-07', title: 'Undergraduate Result of First Entry Test held on 05-07-2026', date: '05-07-2026', badge: 'Entry Test Result', actionLabel: 'Open Result', url: 'https://web.uaf.edu.pk/UploadFiles/Announcements/70f9f7bf-fe25-4fb1-ae10-bc92240f48ef.pdf', details: 'Official result of the first undergraduate entry test.' },
    { id: 'adm-08', title: 'Schedule For INTERVIEW/TEST Of CO-CURRICULAR Activities For Undergraduate Admissions 2026-27', date: '2026-27', badge: 'Schedule', actionLabel: 'Open Schedule', url: 'https://web.uaf.edu.pk/UploadFiles/Announcements/aaea3a73-c5d7-4eba-8932-60b05c644d3f.jpeg', details: 'Schedule for co-curricular activity interviews and tests.' },
    { id: 'adm-09', title: 'Schedule Of Hafiz-E-Quran Test/Interviews For Undergraduate Admission 2026-27', date: '2026-27', badge: 'Schedule', actionLabel: 'Open Schedule', url: 'https://web.uaf.edu.pk/UploadFiles/Announcements/14477d17-1db9-4744-ac7c-7e96fc8e24ae.pdf', details: 'Schedule for Hafiz-e-Quran tests and interviews.' },
    { id: 'adm-10', title: 'Details/Advertisement of Undergraduate Admissions 2026-27', date: '2026-27', badge: 'Admission Advertisement', isImportant: true, actionLabel: 'Open Advertisement', url: 'https://web.uaf.edu.pk/UploadFiles/Announcements/0b3c6ddc-4e43-46ca-9809-75cd6fd09553.pdf', details: 'Official undergraduate admission details and advertisement.' },
    { id: 'adm-11', title: 'THREE YEARS DIPLOMA IN GRAIN STORAGE, SAFETY AND QUALITY MANAGEMENT (GSSQM) WINTER SEMESTER 2026-2027', date: 'Winter 2026-27', badge: 'Diploma Admission', actionLabel: 'Open Notice', url: 'https://web.uaf.edu.pk/contents/admissions/un/2026/GSSQM_Admission_Ad_Form_Winter_Semester_2026-27.pdf', details: 'Admission notice and form for the GSSQM diploma.' },
    { id: 'adm-12', title: 'THREE YEARS DIPLOMA IN MODERN AGRICULTURE TECHNOLOGY (MAT) ACADEMIC SESSION, 2026-2027', date: '2026-27', badge: 'Diploma Admission', actionLabel: 'Open Notice', url: 'https://web.uaf.edu.pk/contents/admissions/un/2026/MAT_Admission_Ad_Form_Winter_Semester_2026-27.pdf', details: 'Admission notice and form for the Modern Agriculture Technology diploma.' },
    { id: 'adm-13', title: 'THREE YEARS DIPLOMA IN AGRICULTURAL SCIENCES (DAS) ACADEMIC SESSION, 2026-2027', date: '2026-27', badge: 'Diploma Admission', actionLabel: 'Open Notice', url: 'https://web.uaf.edu.pk/contents/admissions/un/2026/DAS_Admission_Form_Final_Academic_Session_2026-27.pdf', details: 'Admission notice and form for the Agricultural Sciences diploma.' },
    { id: 'adm-14', title: 'Apply for B.Ed Admission Winter 2026-27 (Click here)', date: 'Winter 2026-27', badge: 'B.Ed Admission', actionLabel: 'Apply Online', url: 'https://eadm.uaf.edu.pk/', details: 'Online application for B.Ed admission.' },
    { id: 'adm-15', title: '1 st MERIT LIST OF B.ED. EVENING PROGRAM (Main Campus)', date: 'Winter 2026-27', badge: 'B.Ed Merit List', actionLabel: 'Open Merit List', url: 'https://web.uaf.edu.pk/UploadFiles/Announcements/56f450d6-bb9d-4f81-960d-535df341156f.pdf', details: 'First merit list for the B.Ed evening program at Main Campus.' },
    { id: 'adm-16', title: '1 st MERIT LIST OF B.ED. WEEKEND PROGRAM (Main Campus)', date: 'Winter 2026-27', badge: 'B.Ed Merit List', actionLabel: 'Open Merit List', url: 'https://web.uaf.edu.pk/UploadFiles/Announcements/72d28ad6-db9d-4036-a526-d24c0940190f.pdf', details: 'First merit list for the B.Ed weekend program at Main Campus.' },
    { id: 'adm-17', title: '1 st MERIT LIST OF B.ED. WEEKEND PROGRAM (PARS Campus)', date: 'Winter 2026-27', badge: 'B.Ed Merit List', actionLabel: 'Open Merit List', url: 'https://web.uaf.edu.pk/UploadFiles/Announcements/76e3731b-548e-426a-ae92-6233a6682c24.pdf', details: 'First merit list for the B.Ed weekend program at PARS Campus.' },
    { id: 'adm-18', title: 'Fee Structure for Winter Semester 2026-27', date: 'Winter 2026-27', badge: 'Fee Structure', actionLabel: 'Open Fee Structure', url: 'https://web.uaf.edu.pk/Contents/admissions/post/2026/Notifaction_Fee_2026-27.pdf', details: 'Fee structure linked from the undergraduate admissions overview.' },
    { id: 'adm-19', title: 'Fee Structure for Winter Semester 2026-27 (In continuation)', date: 'Winter 2026-27', badge: 'Fee Structure', actionLabel: 'Open Fee Structure', url: 'https://web.uaf.edu.pk/Contents/admissions/post/2026/Notifaction_Fee_2026-27_2.pdf', details: 'Continuation of the fee structure linked from the undergraduate admissions overview.' }
  ], []);

  // Current postgraduate admissions links from UAF's live admissions overview.
  const POSTGRAD_NOTICES: AdmissionNotice[] = useMemo(() => [
    {
      id: 'post-01',
      title: 'Apply Online',
      date: 'Winter Semester 2026-27',
      badge: 'Portal Open',
      badgeColor: 'bg-blue-600',
      isImportant: true,
      actionLabel: 'Apply Online',
      url: 'https://postgraduate.uaf.edu.pk/Default.aspx',
      details: 'Online portal for submission of applications for Postgraduate M.Sc. (Hons.), M.Phil, MS, and Ph.D. degree admissions at UAF.'
    },
    {
      id: 'post-02',
      title: 'Online Application Procedure for Postgraduate GAT/GRE (Subject) Test',
      date: '2026-27',
      badge: 'Test Procedure',
      badgeColor: 'bg-blue-600',
      actionLabel: 'View Procedure',
      url: 'https://web.uaf.edu.pk/Contents/admissions/post/Procedure%20of%20Entry%20Test%20UAF%202026-2027.pdf',
      details: 'Step-by-step guideline for candidate registration, test roll number slips, and syllabus outline for UAF Subject GAT/GRE tests.'
    },
    {
      id: 'post-03',
      title: 'Guidelines for Registration/Appearing in GAT/GRE (Subject) Test',
      date: '2026-27',
      badge: 'Guidelines',
      actionLabel: 'View Guidelines',
      url: 'https://web.uaf.edu.pk/Contents/admissions/post/Guideline%20for%20GAT-GRE%20subject%20type%20test%2026-27.pdf',
      details: 'Official UAF guidelines for GAT/GRE subject test registration and postgraduate admission applications.'
    },
    {
      id: 'post-04',
      title: 'Fee Structure for Winter Semester 2026-27',
      date: 'Winter Semester 2026-27',
      badge: 'Fee Schedule',
      badgeColor: 'bg-amber-600',
      actionLabel: 'Download Fee Structure',
      url: 'https://web.uaf.edu.pk/Contents/admissions/post/2026/Notifaction_Fee_2026-27.pdf',
      details: 'Official UAF fee structure for postgraduate degree programs for Winter Semester 2026-27.'
    },
    {
      id: 'post-05',
      title: 'Fee Structure for Winter Semester 2026-27 (In continuation)',
      date: 'Winter Semester 2026-27',
      badge: 'Fee Schedule',
      badgeColor: 'bg-amber-600',
      actionLabel: 'Download Fee Structure',
      url: 'https://web.uaf.edu.pk/Contents/admissions/post/2026/Notifaction_Fee_2026-27_2.pdf',
      details: 'Continuation of the official UAF fee structure for Winter Semester 2026-27.'
    },
    {
      id: 'post-06',
      title: 'Details/Advertisement of Postgraduate Admissions for Winter 2026-27',
      date: 'Official Newspaper Release',
      badge: 'Advertisement',
      badgeColor: 'bg-[#163887]',
      isImportant: true,
      actionLabel: 'Download Advertisement',
      url: 'https://web.uaf.edu.pk/Contents/admissions/post/PG_Admission.pdf',
      details: 'Official advertisement for UAF postgraduate admissions for Winter 2026-27.'
    }
  ], []);

  // Undergraduate programs listed in UAF's official degree program catalog.
  const UNDERGRAD_DEGREE_PROGRAMS: string[] = useMemo(() => [
    'B.Sc. Agricultural Engineering',
    'Doctor of Veterinary Medicine',
    'B.Sc. (Hons.) Home Economics',
    'B.Sc. (Hons.) Human Nutrition and Dietetics',
    'B.Sc. Food Engineering',
    'B.Sc. Textile Engineering Technology',
    'B.Sc. Energy Systems Engineering',
    'B.Sc. Environmental Engineering',
    'Doctor of Pharmacy (Pharm-D)',
    'Bachelor of Business Administration (BBA)',
    'BS (Bio-Informatics)',
    'BS (Biostatistics)',
    'BS (Computer Science)',
    'BS (Information Technology)',
    'BS (Software Engineering)',
    'BBA (Agribusiness)',
    'B.Sc. (Hons.) Poultry Sciences',
    'B.Sc. (Hons.) Agricultural and Resource Economics',
    'B.Sc. (Hons) Agriculture (First Four Semesters)',
    'B.Sc. (Hons) Agriculture Major Agronomy',
    'B.Sc. (Hons.) Agriculture, Major Agri. Biotechnology',
    'B.Sc. (Hons.) Agriculture, Major Entomology',
    'B.Sc. (Hons.) Agriculture Major Forestry',
    'B.Sc. (Hons) Agriculture Major Horticulture',
    'B.Sc. (Hons.) Agriculture Major Plant Pathology',
    'B.Sc. (Hons.) Agriculture Major Plant Breeding and Genetics',
    'B.Sc. (Hons.) Agriculture Major Seed Science and Technology',
    'B.Sc. (Hons.) Agriculture Major Soil Science',
    'B.Sc. (Hons.) Marketing and Agribusiness',
    'BS Forestry',
    'B.Sc. (Hons.) Agricultural and Resource Economics (Composite Degree Program)',
    'B.Sc. (Hons) Agriculture, Major Agri. Extension',
    'B.Sc. (Hons.) Animal Sciences under common admission in B.Sc. (Hons.) Agriculture at Faculty of Animal Husbandry',
    'B.Sc. (Hons.) Environmental Science',
    'B.S Microbiology',
    'B.Sc. (Hons.) Environmental Science',
    'B.Sc. (Hons.) Microbiology',
    'BS Animal Sciences',
    'BS Dairy Science',
    'B.Sc. (Hons.) Food Science and Technology',
    'BS (Chemistry)',
    'BS (Biochemistry)',
    'BS (Botany)',
    'BS (Physics)',
    'BS (Zoology)',
    'BS Mathematics',
    'BS Statistics',
    'BS English (Language and Literature)',
    'BS Commerce',
    'BS Economics',
    'BS Forestry',
    'BS Sociology',
    'Bachelor of Fine Arts (BFA)',
    'Bachelor of Education (Hons.)',
    'BS (Data Science)',
    'BS (Artificial Intelligence)',
    'BS Fisheries and Aquaculture',
    'BS Data Analytics',
    'BS Development Studies',
    'Bachelor of Fashion Design',
    'BS Criminology',
    'BS International Relations',
    'BS Pakistan Studies'
  ], []);

  // Current postgraduate programs listed in the official UAF admissions catalog.
  const POSTGRAD_DEGREE_PROGRAMS: string[] = useMemo(() => [
    'M.Sc. (Hons.) Agriculture - Agronomy',
    'M.Sc. (Hons.) Agriculture - Horticulture',
    'M.Sc. (Hons.) Agriculture - Plant Breeding and Genetics',
    'M.Sc. (Hons.) Agriculture - Plant Pathology',
    'M.Sc. (Hons.) Agriculture - Soil Science',
    'M.Sc. (Hons.) Agriculture - Forestry',
    'M.Sc. (Hons.) Agriculture - Crop Physiology',
    'M.Sc. (Hons.) Agricultural Economics',
    'M.Sc. (Hons.) Agricultural Engineering',
    'M.Sc. (Hons.) Food Technology',
    'M.Sc. (Hons.) Animal Breeding and Genetics',
    'M.Sc. (Hons.) Livestock Management',
    'M.Sc. (Hons.) Animal Nutrition',
    'M.Sc. (Hons.) Poultry Science',
    'M.Sc. (Hons.) Agricultural Extension',
    'M.Sc. (Hons.) Development Economics',
    'M.Sc. (Hons.) Environmental and Resource Economics',
    'M.Sc. (Hons.) Agriculture Biotechnology',
    'M.Sc. (Hons.) Dairy Technology',
    'M.Sc. (Hons.) Rural Development',
    'M.Sc. (Hons.) Home Economics (Human Development and Family Studies)',
    'M.Sc. (Hons.) Home Economics (Clothing and Textile)',
    'M.Sc. (Hons.) Home Economics (Food & Nutrition)',
    'M.Sc. (Hons.) Water Resource Engineering',
    'M.Phil. Anatomy',
    'M.Phil. Clinical Medicine and Surgery',
    'M.Phil. Microbiology',
    'M.Phil. Parasitology',
    'M.Phil. Physiology',
    'M.Phil. Pharmacology',
    'M.Phil. Pathology',
    'M.Phil. Theriogenology',
    'M.Sc. (Hons.) Food Service Management',
    'M.Sc. (Hons.) Food Safety and Quality Management',
    'M.Sc. (Hons.) Environmental Sciences',
    'M.Phil Economics',
    'M.Phil Rural Sociology',
    'M. Phil. Sociology',
    'M.Sc. (Hons.) Agriculture - Agricultural Entomology',
    'M.Phil Education',
    'M.Sc (Hons.) Food Engineering',
    'M.Sc (Hons.) Human Nutrition and Dietetics',
    'MSc (Hons) in Climate Change',
    'MSc (Hons) Seed Science and Technology',
    'MSc (Hons) Environmental Engineering',
    'MSc (Hons) Energy Systems Engineering',
    'M. Phil Mathematics',
    'M. Phil Epidemiology and Public Health',
    'MBA Executive',
    'MBA',
    'MS (Management) Specialization Agribusiness',
    'MS (Management) Specialization Marketting',
    'Master of Philosophy - Botany',
    'Master of Philosophy - Zoology',
    'Master of Philosophy - Chemistry',
    'Master of Philosophy - Biochemistry',
    'Master of Philosophy - Statistics',
    'Master of Philosophy - Physics',
    'M.Phil Biotechnlogy',
    'M.S. Computer Science',
    'MS Software Engineering',
    'MS Finance',
    'MS Textile Technology',
    'MS Bioinformatics',
    'Doctor of Philosophy - Agronomy',
    'Doctor of Philosophy - Horticulture',
    'Doctor of Philosophy - Plant Breeding and Genetics',
    'Doctor of Philosophy - Plant Pathology',
    'Doctor of Philosophy - Soil Science',
    'Doctor of Philosophy - Forestry',
    'Doctor of Philosophy - Crop Physiology',
    'Doctor of Philosophy - Agricultural Economics',
    'Doctor of Philosophy - Rural Sociology',
    'Doctor of Philosophy - Agricultural Engineering',
    'Doctor of Philosophy - Food Technology',
    'Doctor of Philosophy - Water Resource Engineering',
    'Doctor of Philosophy - Animal Breeding and Genetics',
    'Doctor of Philosophy - Livestock Management',
    'Doctor of Philosophy - Animal Nutrition',
    'Doctor of Philosophy - Poultry Science',
    'Doctor of Philosophy - Theriogenology',
    'Doctor of Philosophy - Botany',
    'Doctor of Philosophy - Biochemistry',
    'Doctor of Philosophy - Chemistry',
    'Doctor of Philosophy - Zoology',
    'Doctor of Philosophy - Agricultural Extension',
    'Doctor of Philosophy - Development Economics',
    'Doctor of Philosophy - Environmental and Resource Economics',
    'Doctor of Philosophy - Biotechnology',
    'Doctor of Philosophy - Anatomy',
    'Doctor of Philosophy - Clinical Medicine and Surgery',
    'Doctor of Philosophy - Microbiology',
    'Doctor of Philosophy - Parasitology',
    'Doctor of Philosophy - Physiology',
    'Doctor of Philosophy - Pharmacology',
    'Doctor of Philosophy - Pathology',
    'Doctor of Philosophy - Physics',
    'Doctor of Philosophy - Environmental Sciences',
    'Doctor of Philosophy - Agricultural Entomology',
    'Doctor of Philosophy - Economics',
    'Doctor of Philosophy Human Nutrition and Dietetics',
    'Doctor of Philosophy Statistics',
    'Doctor of Philosophy Computer Science',
    'Doctor of Philosophy Agribusiness',
    'Doctor of Philosophy - Seed Science and Technology',
    'Doctor of Philosophy - Energy Systems Engineering',
    'Doctor of Philosophy Mathematics'
  ], []);

  const questionBankBase = 'https://web.uaf.edu.pk/Contents/admissions/post/question_bank/';

  // Subjects and document destinations from UAF's official postgraduate question bank.
  const POSTGRAD_QUESTION_BANK: QuestionBankItem[] = useMemo(() => [
    { id: '1', subject: 'Business Management Sciences', url: `${questionBankBase}IBMS%20Question%20bank%20for%20GAT_GRE%20Subject%20Type%20Entry%20Test.pdf` },
    { id: '2', subject: 'Computer Science', url: `${questionBankBase}computer_science.pdf` },
    { id: '3', subject: 'Food Engineering', url: `${questionBankBase}food_engineering.pdf` },
    { id: '4', subject: 'Pathology', url: `${questionBankBase}PATHOLOGY.pdf` },
    { id: '5', subject: 'Seed Science & Technology', url: `${questionBankBase}Seed%20Science%20and%20Technology-%28MCQs%29.pdf` },
    { id: '6', subject: 'Microbiology', url: `${questionBankBase}microbiology.pdf` },
    { id: '7', subject: 'Economics', url: `${questionBankBase}Question%20bank%20%28Economics%29-entry-test-2021-22.pdf` },
    { id: '8', subject: 'Physiology', url: `${questionBankBase}MCQ.physiology.pdf` },
    { id: '9', subject: 'Pharmacology', url: `${questionBankBase}MCQs%20For%20Pharmacology.pdf` },
    { id: '10', subject: 'Theriogenology', url: `${questionBankBase}Theriogenology%20MCQS.pdf` },
    { id: '11', subject: 'Chemistry', url: `${questionBankBase}chemistry.pdf` },
    { id: '12', subject: 'Food Technology', url: `${questionBankBase}food_technology.pdf` },
    { id: '13', subject: 'Human Nutrition and Dietetics', url: `${questionBankBase}HND-NIFSAT%20Questions%20Bank%20for%20Web.pdf` },
    { id: '14', subject: 'Mathematics', url: `${questionBankBase}math.pdf` },
    { id: '15', subject: 'Physics', url: `${questionBankBase}Physics%201000%20Sample%20MCQs.pdf` },
    { id: '16', subject: 'Zoology', url: `${questionBankBase}zoology.pdf` },
    { id: '17', subject: 'Agri. Engineering', url: `${questionBankBase}MCQS%20AGRI%20ENGG%2006-09-2021.pdf` },
    { id: '18', subject: 'Plant Breeding and Genetics', url: `${questionBankBase}Subject%20PBG%20model%20Questions.pdf` },
    { id: '19', subject: 'Botany', url: `${questionBankBase}botany.pdf` },
    { id: '20', subject: 'Marketing', url: `${questionBankBase}Marketing%20Question%20bank%20for%20GAT_GRE%20Subject%20Type%20Entry%20Test.pdf` },
    { id: '21', subject: 'Agri. Extension', url: `${questionBankBase}agri_extension.pdf` },
    { id: '22', subject: 'Education', url: `${questionBankBase}Education.pdf` },
    { id: '23', subject: 'Rural Development', url: `${questionBankBase}MCQs%20M.Sc.%28Hons.%29%20Rural%20Development%20%20%28%20with%20Answer%20Key%29.pdf` },
    { id: '24', subject: 'Food and Nutrition', url: `${questionBankBase}food_nutrition.pdf` },
    { id: '25', subject: 'Human Development and Family Studies', url: `${questionBankBase}human_development.pdf` },
    { id: '26', subject: 'Textile and Clothing', url: `${questionBankBase}txtile_clothing.pdf` },
    { id: '27', subject: 'Statistics', url: `${questionBankBase}stat.pdf` },
    { id: '28', subject: 'Biochemistry', url: `${questionBankBase}biochemistry.pdf` },
    { id: '29', subject: 'Water Resources Engineering', url: `${questionBankBase}Question%20Bank%20for%20WRE.pdf` },
    { id: '30', subject: 'Clinical Medicine and Surgery', url: `${questionBankBase}clinical_medicine_surgery.pdf` },
    { id: '31', subject: 'Rural Sociology', url: `${questionBankBase}MCQs%20%28Dept.%20of%20Rural%20Sociology%29_.pdf` },
    { id: '32', subject: 'Structures and Environmental Engineering', url: `${questionBankBase}SEE.pdf` },
    { id: '33', subject: 'Soil Science', url: `${questionBankBase}soil_science.pdf` },
    { id: '34', subject: 'Entomology', url: `${questionBankBase}entomology.pdf` },
    { id: '35', subject: 'Plant Pathology', url: `${questionBankBase}Plant%20Pathology.pdf` },
    { id: '36', subject: 'Agronomy', url: `${questionBankBase}MCQs%20in%20Agronomy.pdf` },
    { id: '37', subject: 'Forestry and Range Management', url: `${questionBankBase}Forestry%20and%20Range%20Management.pdf` },
    { id: '38', subject: 'Verbal Analytic and Quantitative Reasoning', url: `${questionBankBase}varbal_analytics.pdf` },
    { id: '39', subject: 'Animal and Dairy Sciences', url: `${questionBankBase}animal_dairy_sciences.pdf` },
    { id: '40', subject: 'Environmental Science', url: `${questionBankBase}environmental_science.pdf` },
    { id: '41', subject: 'Horticulture', url: `${questionBankBase}horticulture.pdf` },
    { id: '42', subject: 'Parasitology', url: `${questionBankBase}Parasitology%20Question%20Banks%20GAT-GRE%20%20%281000%29.pdf` },
    { id: '43', subject: 'Epidemiology', url: `${questionBankBase}eph.pdf` },
    { id: '44', subject: 'Doctor of Veterinary Medicine', url: `${questionBankBase}dvm.pdf` },
    { id: '45', subject: 'Biotechnology', url: `${questionBankBase}biotechnology.pdf` },
    { id: '46', subject: 'Biological Sciences', url: `${questionBankBase}biological_sciences.pdf` },
    { id: '47', subject: 'Energy Systems Engineering', url: `${questionBankBase}energy_systems_engineering.pdf` },
    { id: '48', subject: 'Bio-Informatics', url: `${questionBankBase}bioinformatics%20.pdf` },
    { id: '49', subject: 'Agribusiness', url: `${questionBankBase}Pool%20of%20MCQs%20for%20Agribusiness.pdf` },
    { id: '50', subject: 'MBA Executive', url: `${questionBankBase}Pool%20of%20MCQs%20FOR%20MBA%20MBA%20EXECUTIVE.pdf` },
    { id: '51', subject: 'MS Finance', url: `${questionBankBase}POOL%20OF%20MCQs%20FOR%20MS%20FINANCE-converted.pdf` },
    { id: '52', subject: 'MS Marketing', url: `${questionBankBase}Pool%20of%20MCQs%20for%20MS%20Marketing.pdf` },
    { id: '53', subject: 'Fiber and Textile Technology', url: `${questionBankBase}textile_technology.pdf` }
  ], []);

  const filteredQuestionBank = useMemo(() => {
    if (!qbSearch.trim()) return POSTGRAD_QUESTION_BANK;
    const q = qbSearch.toLowerCase();
    return POSTGRAD_QUESTION_BANK.filter(item => item.subject.toLowerCase().includes(q));
  }, [POSTGRAD_QUESTION_BANK, qbSearch]);

  const handleLinkClick = (notice: AdmissionNotice) => setSelectedNotice(notice);

  const currentNotices = isPostgraduate ? POSTGRAD_NOTICES : UNDERGRAD_NOTICES;
  const currentDegrees = isPostgraduate ? POSTGRAD_DEGREE_PROGRAMS : UNDERGRAD_DEGREE_PROGRAMS;

  return (
    <div className="min-h-screen bg-[#f4f6f8] text-stone-800 font-sans">

      {/* =====================================================
          1. TOP HISTORIC CAMPUS BUILDING HERO BANNER
          User Requests:
          - "top img ku light kru dark shade nai krna" (Bright daylight natural image)
          - "img ky last pr ju rouded colr add nai krna" (No colored/rounded bottom border)
          - "img ki hight thoreesee kam krdu" (Balanced height 210px–240px)
          - "just mid m left to right under graduate likha hu jesy faculty waly pages pr huta tha"
          - "hero img ky upr sy back to home ka option remove krdu sesion b remove kru"
      ====================================================== */}
      <section className="relative w-full overflow-hidden h-[260px] sm:h-[295px] md:h-[325px] lg:h-[345px] flex items-center">
        {/* Background Image: Bright, daylight, historic campus facade */}
        <div className="absolute inset-0 w-full h-full">
          <img
            src="/training-water-centres-building.jpg"
            alt="University of Agriculture Faisalabad Historic Campus"
            className="w-full h-full object-cover object-center brightness-105 contrast-100"
          />
          {/* Harmonious light-dark gradient shade for text clarity and bright daylight feel */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#071b2d]/40 via-[#071b2d]/20 to-transparent" />
        </div>

        {/* Foreground Content: Clean, in the middle, left to right like faculty pages */}
        <div className="relative z-10 max-w-[1300px] w-full mx-auto px-4 sm:px-6 lg:px-8 text-left">
          <div className="max-w-3xl space-y-2 sm:space-y-2.5">
            
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/40 backdrop-blur-md border border-white/30 text-amber-300 text-[11px] sm:text-xs font-bold uppercase tracking-wider shadow-sm">
              <span className="w-2 h-2 rounded-full bg-[#e8a62a] animate-pulse" />
              <span>DIRECTORATE OF ADMISSIONS • UAF</span>
            </div>

            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-[40px] font-bold text-white tracking-tight leading-[1.18] font-serif-heading drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)]">
              <span>{isPostgraduate ? 'Postgraduate ' : 'Undergraduate '}</span>
              <span className="text-[#e8a62a] italic font-medium">
                {isPostgraduate ? 'Admissions Winter 2026–27' : 'Admissions 2026–2027'}
              </span>
            </h1>

            <p className="text-white/95 text-xs sm:text-sm leading-relaxed max-w-2xl font-medium drop-shadow-[0_2px_4px_rgba(0,0,0,0.85)]">
              {isPostgraduate
                ? 'Official admission portal for M.Sc. (Hons.), M.Phil, MS, and Ph.D. degree programs, entry test guidelines, and question bank.'
                : 'Official gateway for undergraduate 4-year and 5-year degree programs, merit selections, and entry test gazettes.'}
            </p>

          </div>
        </div>
      </section>

      {/* =====================================================
          2. FLOATING PILL BAR
          User Request:
          - "see in postgraduate show the menu on pillo bar that in img"
          - "pillobar ki width small hi krdu according to the text plz do this"
          - (w-fit shrink-to-fit according to text, no artificial min-width)
      ====================================================== */}
      <div className="relative z-40 -mt-5 sm:-mt-6 flex justify-center px-4">
        <div className="inline-flex items-center bg-[#071b2d] text-white rounded-full p-1 sm:p-1.5 shadow-[0_12px_32px_rgba(7,27,45,0.4)] border-2 border-[#c99738]/80 w-fit max-w-full">
          <nav className="flex items-center gap-1 sm:gap-1.5 text-xs sm:text-[13px] font-bold">
            
            {/* 1. Overview Tab */}
            <button
              type="button"
              onClick={() => setActiveTab('overview')}
              className={`py-2 px-3.5 sm:px-5 rounded-full transition-all duration-200 cursor-pointer flex items-center gap-1.5 sm:gap-2 whitespace-nowrap ${
                activeTab === 'overview'
                  ? 'bg-[#163887] text-white shadow-md ring-1 ring-blue-400/50'
                  : 'text-white hover:bg-[#163887]'
              }`}
            >
              <FolderOpen className="w-3.5 h-3.5 text-[#e8a62a]" />
              <span>Overview</span>
            </button>

            {/* 2. Scheme of Studies / Degree Programs Tab */}
            <button
              type="button"
              onClick={() => setActiveTab('schemes')}
              className={`py-2 px-3.5 sm:px-5 rounded-full transition-all duration-200 cursor-pointer flex items-center gap-1.5 sm:gap-2 whitespace-nowrap ${
                activeTab === 'schemes'
                  ? 'bg-[#163887] text-white shadow-md ring-1 ring-blue-400/50'
                  : 'text-white hover:bg-[#163887]'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5 text-[#e8a62a]" />
              <span>{isPostgraduate ? 'Degree Programs' : 'Scheme of Studies'}</span>
            </button>

            {/* 3. Question Bank Tab (Specifically for Postgraduate as shown in UAF admissions image) */}
            {isPostgraduate && (
              <button
                type="button"
                onClick={() => setActiveTab('question_bank')}
                className={`py-2 px-3.5 sm:px-5 rounded-full transition-all duration-200 cursor-pointer flex items-center gap-1.5 sm:gap-2 whitespace-nowrap ${
                  activeTab === 'question_bank'
                    ? 'bg-[#163887] text-white shadow-md ring-1 ring-blue-400/50'
                    : 'text-white hover:bg-[#163887]'
                }`}
              >
                <HelpCircle className="w-3.5 h-3.5 text-[#e8a62a]" />
                <span>Question Bank</span>
              </button>
            )}

          </nav>
        </div>
      </div>

      {/* =====================================================
          3. MAIN CONTENT CONTAINER
          (No sidebar bars, matches screenshots with heading & blue line)
      ====================================================== */}
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">

        {/* TAB 1: OVERVIEW */}
        {activeTab === 'overview' && (
          <div className="bg-white p-6 sm:p-10 rounded-xl border border-stone-200 shadow-sm text-left space-y-5">
            
            {/* Heading matching Image 1 or Image 2 */}
            <div>
              <div className="flex items-center justify-between">
                <h2 className="text-xl sm:text-2xl lg:text-[26px] font-bold text-stone-900 tracking-tight">
                  {isPostgraduate ? 'Postgraduate Admission Winter 2026-27' : 'Undergraduate Admissions 2026-27'}
                </h2>
                
                {/* Subtle Category indicator / quick toggle if user wants to peek */}
                <button
                  type="button"
                  onClick={() => {
                    const next = isPostgraduate ? 'undergraduate' : 'postgraduate';
                    setCurrentCategory(next);
                    setActiveTab('overview');
                  }}
                  className="hidden sm:inline-flex items-center gap-1.5 text-xs text-stone-500 hover:text-blue-700 font-semibold px-2.5 py-1 rounded bg-stone-100 hover:bg-stone-200 transition-colors cursor-pointer"
                >
                  <span>Switch to {isPostgraduate ? 'Undergraduate' : 'Postgraduate'}</span>
                </button>
              </div>

              {/* Solid blue bar line matching screenshots */}
              <div className="w-full h-1 bg-[#163887] mt-2.5 mb-5" />
            </div>

            {/* Links list */}
            <ul className="space-y-3 text-xs sm:text-[14px] leading-relaxed">
              {currentNotices.map((notice) => (
                <li key={notice.id} className="flex items-start gap-2">
                  {!isPostgraduate && notice.id === 'adm-01' ? (
                    <button
                      type="button"
                      onClick={onOpenMeritLists}
                      className="text-left text-[#163887] hover:text-blue-700 hover:underline font-medium transition-colors cursor-pointer"
                    >
                      {notice.title}
                    </button>
                  ) : notice.url ? (
                    <a href={notice.url} target="_blank" rel="noreferrer" className="text-left text-[#163887] hover:text-blue-700 hover:underline font-medium transition-colors">
                      {notice.title}
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleLinkClick(notice)}
                      className="text-left text-[#163887] hover:text-blue-700 hover:underline font-medium transition-colors cursor-pointer"
                    >
                      {notice.title}
                    </button>
                  )}
                </li>
              ))}
            </ul>

          </div>
        )}

        {/* TAB 2: SCHEME OF STUDIES / DEGREE PROGRAMS (Exact numbered list) */}
        {activeTab === 'schemes' && (
          <div className="bg-white p-6 sm:p-10 rounded-xl border border-stone-200 shadow-sm text-left space-y-5">
            <div>
              <h2 className="text-xl sm:text-2xl lg:text-[26px] font-bold text-stone-900 tracking-tight">
                {isPostgraduate ? 'Postgraduate Degree Programs' : 'Undergraduate Degree Programs'}
              </h2>
              <div className="w-full h-1 bg-[#163887] mt-2.5 mb-5" />
            </div>

            {/* Exact Numbered List from Image 1 */}
            <ol className="space-y-2.5 text-xs sm:text-[14px] leading-relaxed pl-1">
              {currentDegrees.map((degree, idx) => (
                <li key={idx} className="flex items-baseline gap-2">
                  <span className="font-semibold text-stone-700 select-none min-w-[24px]">
                    {idx + 1}.
                  </span>
                  <span className="text-stone-800 font-medium">{degree}</span>
                </li>
              ))}
            </ol>
          </div>
        )}

        {/* TAB 3: QUESTION BANK (Postgraduate Only - Official UAF Helping Material) */}
        {activeTab === 'question_bank' && isPostgraduate && (
          <div className="bg-white p-6 sm:p-10 rounded-xl border border-stone-200 shadow-sm text-left space-y-5">
            <div>
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div>
                  <h2 className="text-xl sm:text-2xl lg:text-[26px] font-bold text-stone-900 tracking-tight">
                    Question Bank for Postgraduate Admission Entry Test
                  </h2>
                  <p className="text-xs text-stone-500 mt-1">
                    Browse the subject-wise postgraduate entry test question banks published by UAF.
                  </p>
                </div>
                
                {/* Search in Question Bank */}
                <div className="relative w-full sm:w-64 shrink-0">
                  <Search className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={qbSearch}
                    onChange={(e) => setQbSearch(e.target.value)}
                    placeholder="Search subjects..."
                    className="w-full pl-8 pr-3 py-1.5 text-xs rounded border border-stone-300 focus:outline-none focus:ring-1 focus:ring-[#163887] bg-white"
                  />
                </div>
              </div>

              {/* Solid blue bar line matching Image 1 & 2 */}
              <div className="w-full h-1 bg-[#163887] mt-2.5 mb-5" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {filteredQuestionBank.map((item) => (
                <a
                  key={item.id}
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between gap-3 p-4 rounded-lg border border-stone-200 bg-stone-50 hover:bg-white hover:border-[#163887] transition-colors"
                >
                  <span className="font-semibold text-sm text-[#163887] group-hover:underline">{item.subject}</span>
                  <FileText className="w-4 h-4 text-[#d28d1e] shrink-0" />
                </a>
              ))}
              {filteredQuestionBank.length === 0 && (
                <p className="text-sm text-stone-500 md:col-span-2 lg:col-span-3">No subjects match your search.</p>
              )}
            </div>
          </div>
        )}

      </div>

      {/* =====================================================
          7. GENERAL NOTICE DETAIL MODAL
      ====================================================== */}
      {selectedNotice && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl max-w-2xl w-full shadow-2xl border border-stone-300 overflow-hidden max-h-[90vh] flex flex-col text-left">
            <div className="bg-[#071b2d] text-white p-5 flex items-center justify-between border-b-2 border-[#ed9d09]">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-[#ed9d09]">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-bold text-amber-300 uppercase tracking-widest block">
                    UAF Official Notification
                  </span>
                  <h3 className="text-sm sm:text-base font-bold text-white leading-tight">
                    {selectedNotice.title}
                  </h3>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedNotice(null)}
                className="text-white/70 hover:text-white p-1.5 rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-4 text-left text-xs sm:text-sm text-stone-700 leading-relaxed">
              <div className="flex items-center gap-3 pb-2 border-b border-stone-200 text-xs">
                <span className={`px-2 py-0.5 rounded text-white font-bold text-[11px] ${selectedNotice.badgeColor || 'bg-stone-700'}`}>
                  {selectedNotice.badge}
                </span>
                <span className="text-stone-500">{selectedNotice.date}</span>
              </div>

              <div>
                <h4 className="font-bold text-stone-900 text-sm mb-1">Official Summary & Guidelines</h4>
                <p>{selectedNotice.details}</p>
              </div>

              {selectedNotice.subItems && selectedNotice.subItems.length > 0 && (
                <div className="space-y-1.5 pt-2">
                  <h4 className="font-bold text-stone-900 text-xs uppercase tracking-wider">
                    Constituent Schedules / Items
                  </h4>
                  <div className="divide-y divide-stone-100 border border-stone-200 rounded-lg overflow-hidden">
                    {selectedNotice.subItems.map((sub, sIdx) => (
                      <div key={sIdx} className="p-2.5 bg-stone-50 flex items-center justify-between text-xs">
                        <span className="font-semibold text-stone-800">{sub.name}</span>
                        <span className="text-black font-bold">{sub.date || sub.quota || 'Active'}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="bg-stone-50 p-4 border-t border-stone-200 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={onOpenCalculator}
                className="px-3.5 py-1.5 bg-stone-200 hover:bg-stone-300 text-stone-800 font-bold text-xs rounded transition-colors cursor-pointer"
              >
                Merit Calculator
              </button>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    const text = `UAF OFFICIAL NOTICE\n${selectedNotice.title}\nDate: ${selectedNotice.date}\n\n${selectedNotice.details}`;
                    const file = new Blob([text], { type: 'text/plain' });
                    const a = document.createElement('a');
                    a.href = URL.createObjectURL(file);
                    a.download = selectedNotice.downloadFilename || 'UAF_Notice.txt';
                    document.body.appendChild(a);
                    a.click();
                    document.body.removeChild(a);
                  }}
                  className="px-4 py-1.5 bg-[#163887] hover:bg-[#102a6b] text-white font-bold text-xs rounded transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download Document</span>
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedNotice(null)}
                  className="px-4 py-1.5 bg-[#163887] hover:bg-[#10275e] text-white font-bold text-xs rounded transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
