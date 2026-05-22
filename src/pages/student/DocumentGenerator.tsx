import React, { useState, useMemo } from 'react';
import { Card } from '@/src/components/ui/Card';
import { Button } from '@/src/components/ui/Button';
import { Badge } from '@/src/components/ui/Badge';
import { Input } from '@/src/components/ui/Input';
import {
  FileText, Download, Wand2, Eye, EyeOff, CheckCircle2,
  User, Building, MapPin, Phone, Mail, BookOpen,
  Calendar, Users, ClipboardCheck, RotateCcw, Sparkles
} from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { motion, AnimatePresence } from 'motion/react';
import { PaperWrapper } from '@/src/components/templates/PaperWrapper';
import { ResumePreview } from '@/src/components/templates/ResumePreview';
import { ConsentPreview } from '@/src/components/templates/ConsentPreview';
import { MOAPreview } from '@/src/components/templates/MOAPreview';
import { EndorsementPreview } from '@/src/components/templates/EndorsementPreview';
import { ComposeModal } from '@/src/components/compose/ComposeModal';
import {
  downloadResumeTemplate,
  downloadConsentTemplate,
  downloadMOATemplate,
  downloadEndorsementTemplate
} from '@/src/utils/templateGenerator';

type DocType = 'resume' | 'consent' | 'moa' | 'endorsement';

interface DocConfig {
  key: DocType;
  label: string;
  icon: React.ReactNode;
  color: string;
  description: string;
  download: () => void;
  metadata: { type: string; version: string; size: string };
}

const DOC_CONFIGS: DocConfig[] = [
  {
    key: 'resume', label: 'Resume', icon: <User size={16} />,
    color: 'bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900',
    description: 'Personal information, education, skills, and references for OJT deployment.',
    download: downloadResumeTemplate,
    metadata: { type: 'DOCX', version: 'v1.0', size: '320 KB' }
  },
  {
    key: 'consent', label: 'Letter of Consent', icon: <ClipboardCheck size={16} />,
    color: 'bg-zinc-800 dark:bg-zinc-200 text-white dark:text-zinc-900',
    description: 'Parental/guardian consent for student OJT deployment.',
    download: downloadConsentTemplate,
    metadata: { type: 'DOC', version: 'v2.1', size: '280 KB' }
  },
  {
    key: 'moa', label: 'MOA', icon: <BookOpen size={16} />,
    color: 'bg-zinc-700 dark:bg-zinc-300 text-white dark:text-zinc-900',
    description: 'Memorandum of Agreement between school and host company.',
    download: downloadMOATemplate,
    metadata: { type: 'DOC', version: 'v1.0', size: '2.5 MB' }
  },
  {
    key: 'endorsement', label: 'Endorsement', icon: <FileText size={16} />,
    color: 'bg-zinc-600 dark:bg-zinc-400 text-white dark:text-zinc-900',
    description: 'Official endorsement letter from the school to the host company.',
    download: downloadEndorsementTemplate,
    metadata: { type: 'DOC', version: 'v1.0', size: '120 KB' }
  }
];

// Smart template field mappings — maps profile fields to template fields
const FIELD_MAPPINGS: Record<DocType, Record<string, string>> = {
  resume: {
    'studentName': 'Full Name',
    'email': 'Email Address',
    'contactNumber': 'Contact Number',
    'address': 'Address',
    'program': 'Program',
    'section': 'Section',
  },
  consent: {
    'studentName': 'Student Name',
    'guardianName': 'Parent/Guardian Name',
    'companyName': 'Company Name',
    'companyAddress': 'Company Address',
  },
  moa: {
    'companyName': 'Company Name',
    'companyAddress': 'Company Address',
    'companyRep': 'Company Representative',
  },
  endorsement: {
    'studentName': 'Student Name',
    'companyName': 'Company Name',
    'companyAddress': 'Company Address',
    'companyRep': 'Contact Person',
    'contactNumber': 'Contact Number',
    'program': 'Course/Section',
  }
};

export const DocumentGenerator = () => {
  const [activeDoc, setActiveDoc] = useState<DocType>('resume');
  const [showPreview, setShowPreview] = useState(true);
  const [composeOpen, setComposeOpen] = useState(false);
  const [activeField, setActiveField] = useState('');
  const [filledCount, setFilledCount] = useState(0);

  // Shared profile data (the "smart" part — fill once, use everywhere)
  const [profile, setProfile] = useState({
    studentName: '',
    email: '',
    contactNumber: '',
    address: '',
    program: '',
    section: '',
    guardianName: '',
    guardianContact: '',
    companyName: '',
    companyAddress: '',
    companyRep: '',
    companyPhone: '',
  });

  // Per-document field overrides
  const [docFields, setDocFields] = useState<Record<DocType, Record<string, string>>>({
    resume: {},
    consent: {},
    moa: {},
    endorsement: {}
  });

  // Merge profile data into document-specific fields
  const mergedFields = useMemo(() => {
    const mapping = FIELD_MAPPINGS[activeDoc];
    const base: Record<string, string> = {};

    // Map profile fields to template fields
    Object.entries(mapping).forEach(([profileKey, templateKey]) => {
      const val = profile[profileKey as keyof typeof profile];
      if (val) base[templateKey] = val;
    });

    // Layer document-specific overrides on top
    return { ...base, ...docFields[activeDoc] };
  }, [activeDoc, profile, docFields]);

  // Count total filled fields across all docs
  const totalFilled = useMemo(() => {
    let count = 0;
    Object.values(profile).forEach(v => { if (v) count++; });
    Object.values(docFields).forEach(doc => {
      Object.values(doc).forEach(v => { if (v) count++; });
    });
    return count;
  }, [profile, docFields]);

  const handleFieldClick = (label: string) => {
    setActiveField(label);
    setComposeOpen(true);
  };

  const handleApply = (content: string) => {
    if (activeField) {
      setDocFields(prev => ({
        ...prev,
        [activeDoc]: { ...prev[activeDoc], [activeField]: content }
      }));
    }
    setComposeOpen(false);
    setActiveField('');
  };

  const handleSmartAutoFill = () => {
    const now = new Date();
    setProfile({
      studentName: 'John Dwayne B. Guaniso',
      email: 'student@practicum.edu',
      contactNumber: '(0912) 345-6789',
      address: '289 L. de Guzman Street, Concepcion I, Marikina City, 1807 Metro Manila',
      program: 'BSIT',
      section: '402',
      guardianName: 'Mary Jane B. Guaniso',
      guardianContact: '(0917) 123-4567',
      companyName: 'Tech Solutions Inc.',
      companyAddress: '289 L. de Guzman Street, Concepcion I, Marikina City, 1807 Metro Manila',
      companyRep: 'Mr. John Smith',
      companyPhone: '(02) 8888-9999',
    });

    // Also fill document-specific fields
    setDocFields(prev => ({
      ...prev,
      resume: {
        ...prev.resume,
        'Date of Birth': 'January 15, 2004',
        'Civil Status': 'Single',
        'College School': '[SCHOOL NAME] - DEMO',
        'College Year': '2026',
        'School Year': '2025-2026',
      },
      consent: {
        ...prev.consent,
        'Date': now.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
        'Course/Section': 'BSIT-402',
        'OJT Duration': '122 hours',
        'Guardian Printed Name': 'Mary Jane B. Guaniso',
        'Guardian Contact': '(0917) 123-4567',
        'Relationship': 'Mother',
      },
      moa: {
        ...prev.moa,
        'Start Date': 'April 1, 2026',
        'End Date': 'June 30, 2026',
        'Day': now.getDate().toString(),
        'Month': now.toLocaleDateString('en-US', { month: 'long' }),
        'Year': now.getFullYear().toString().slice(-2),
      },
      endorsement: {
        ...prev.endorsement,
        'Date': now.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
        'Required Hours': '460',
        'School Contact': '(02) 8682-1234',
        'School Email': 'practicum@stimarikina.edu.ph',
        'Practicum Coordinator Name': 'Prof. Maria Santos',
      }
    }));
  };

  const handleReset = () => {
    setProfile({
      studentName: '', email: '', contactNumber: '', address: '',
      program: '', section: '', guardianName: '', guardianContact: '',
      companyName: '', companyAddress: '', companyRep: '', companyPhone: '',
    });
    setDocFields({ resume: {}, consent: {}, moa: {}, endorsement: {} });
  };

  const handleAutoFillForDoc = () => {
    handleSmartAutoFill();
  };

  const activeConfig = DOC_CONFIGS.find(d => d.key === activeDoc)!;

  return (
    <div className="space-y-6 pb-12">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-bold text-zinc-900 dark:text-zinc-100 tracking-tight">
            Document Generator
          </h1>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
            Fill once, generate all — form inputs + smart templates, no AI required
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="default" className="text-[10px]">
            {totalFilled} fields filled
          </Badge>
        </div>
      </div>

      {/* Document Type Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-1 custom-scrollbar">
        {DOC_CONFIGS.map((doc, i) => (
          <motion.button
            key={doc.key}
            onClick={() => setActiveDoc(doc.key)}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={cn(
              "flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all border whitespace-nowrap",
              activeDoc === doc.key
                ? "bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 border-zinc-900 dark:border-zinc-100 shadow-md"
                : "bg-white dark:bg-zinc-900 text-zinc-500 dark:text-zinc-400 border-zinc-200 dark:border-zinc-800 hover:border-zinc-400 dark:hover:border-zinc-600"
            )}
          >
            {doc.icon}
            {doc.label}
            {Object.keys(docFields[doc.key]).length > 0 && (
              <span className={cn(
                "w-2 h-2 rounded-full",
                activeDoc === doc.key ? "bg-white/60 dark:bg-zinc-900/60" : "bg-zinc-400"
              )} />
            )}
          </motion.button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Preview */}
        <div className="lg:col-span-2">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeDoc}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
            >
              <PaperWrapper
                title={`${activeConfig.label} Template`}
                onDownload={activeConfig.download}
                metadata={activeConfig.metadata}
                onAutoFill={handleAutoFillForDoc}
              >
                {activeDoc === 'resume' && (
                  <ResumePreview fieldValues={mergedFields} onFieldClick={handleFieldClick} />
                )}
                {activeDoc === 'consent' && (
                  <ConsentPreview fieldValues={mergedFields} onFieldClick={handleFieldClick} />
                )}
                {activeDoc === 'moa' && (
                  <MOAPreview fieldValues={mergedFields} onFieldClick={handleFieldClick} />
                )}
                {activeDoc === 'endorsement' && (
                  <EndorsementPreview fieldValues={mergedFields} onFieldClick={handleFieldClick} />
                )}
              </PaperWrapper>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right: Smart Form Panel */}
        <div className="space-y-5">
          {/* Smart Profile Card */}
          <Card
            title="Smart Profile Data"
            action={
              <div className="flex gap-1.5">
                <Button size="sm" variant="outline" icon={<RotateCcw size={12} />} onClick={handleReset}>
                  Reset
                </Button>
                <Button size="sm" variant="primary" icon={<Wand2 size={12} className="text-amber-300" />} onClick={handleSmartAutoFill}>
                  Demo Fill
                </Button>
              </div>
            }
          >
            <div className="space-y-4">
              <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed bg-zinc-50 dark:bg-zinc-800/50 p-2.5 rounded-lg border border-zinc-100 dark:border-zinc-800">
                <Sparkles size={12} className="inline mr-1 text-amber-500" />
                Fill your profile once — data flows into <strong className="text-black dark:text-white">all 4 templates</strong> automatically.
              </p>

              {/* Student Info */}
              <div>
                <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <User size={11} /> Student Information
                </p>
                <div className="space-y-2">
                  <Input label="Full Name" value={profile.studentName} onChange={e => setProfile(p => ({ ...p, studentName: e.target.value }))} icon={<User size={12} />} />
                  <Input label="Email" value={profile.email} onChange={e => setProfile(p => ({ ...p, email: e.target.value }))} icon={<Mail size={12} />} />
                  <div className="grid grid-cols-2 gap-2">
                    <Input label="Program" value={profile.program} onChange={e => setProfile(p => ({ ...p, program: e.target.value }))} icon={<BookOpen size={12} />} />
                    <Input label="Section" value={profile.section} onChange={e => setProfile(p => ({ ...p, section: e.target.value }))} />
                  </div>
                  <Input label="Contact #" value={profile.contactNumber} onChange={e => setProfile(p => ({ ...p, contactNumber: e.target.value }))} icon={<Phone size={12} />} />
                  <Input label="Address" value={profile.address} onChange={e => setProfile(p => ({ ...p, address: e.target.value }))} icon={<MapPin size={12} />} />
                </div>
              </div>

              {/* Guardian Info */}
              <div>
                <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <Users size={11} /> Guardian Information
                </p>
                <div className="space-y-2">
                  <Input label="Guardian Name" value={profile.guardianName} onChange={e => setProfile(p => ({ ...p, guardianName: e.target.value }))} icon={<User size={12} />} />
                  <Input label="Guardian Contact" value={profile.guardianContact} onChange={e => setProfile(p => ({ ...p, guardianContact: e.target.value }))} icon={<Phone size={12} />} />
                </div>
              </div>

              {/* Company Info */}
              <div>
                <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <Building size={11} /> Company Information
                </p>
                <div className="space-y-2">
                  <Input label="Company Name" value={profile.companyName} onChange={e => setProfile(p => ({ ...p, companyName: e.target.value }))} icon={<Building size={12} />} />
                  <Input label="Company Address" value={profile.companyAddress} onChange={e => setProfile(p => ({ ...p, companyAddress: e.target.value }))} icon={<MapPin size={12} />} />
                  <Input label="Contact Person" value={profile.companyRep} onChange={e => setProfile(p => ({ ...p, companyRep: e.target.value }))} icon={<User size={12} />} />
                  <Input label="Company Phone" value={profile.companyPhone} onChange={e => setProfile(p => ({ ...p, companyPhone: e.target.value }))} icon={<Phone size={12} />} />
                </div>
              </div>
            </div>
          </Card>

          {/* Field Coverage Tracker */}
          <Card title="Template Coverage">
            <div className="space-y-3">
              {DOC_CONFIGS.map(doc => {
                const mapping = FIELD_MAPPINGS[doc.key];
                const mappedCount = Object.entries(mapping).filter(
                  ([profileKey]) => profile[profileKey as keyof typeof profile]
                ).length;
                const overrideCount = Object.keys(docFields[doc.key]).length;
                const totalForDoc = mappedCount + overrideCount;
                const pct = Math.min(100, Math.round((totalForDoc / (Object.keys(mapping).length + 3)) * 100));

                return (
                  <button
                    key={doc.key}
                    onClick={() => setActiveDoc(doc.key)}
                    className={cn(
                      "w-full p-3 rounded-lg border transition-all text-left",
                      activeDoc === doc.key
                        ? "bg-zinc-50 dark:bg-zinc-800/50 border-zinc-300 dark:border-zinc-700"
                        : "bg-white dark:bg-zinc-950 border-zinc-100 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700"
                    )}
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-xs font-bold text-zinc-700 dark:text-zinc-300 flex items-center gap-1.5">
                        {doc.icon} {doc.label}
                      </span>
                      <span className="text-[10px] font-bold text-zinc-500">{pct}%</span>
                    </div>
                    <div className="w-full h-1.5 bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-zinc-900 dark:bg-zinc-100 rounded-full"
                        initial={{ width: 0 }}
                        animate={{ width: `${pct}%` }}
                        transition={{ duration: 0.5, ease: 'easeOut' }}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </Card>

          {/* Quick Actions */}
          <Card title="Quick Actions">
            <div className="space-y-2">
              <Button
                className="w-full justify-center"
                variant="primary"
                icon={<Download size={14} />}
                onClick={activeConfig.download}
              >
                Download {activeConfig.label}
              </Button>
              <Button
                className="w-full justify-center"
                variant="outline"
                icon={<Download size={14} />}
                onClick={() => {
                  downloadResumeTemplate();
                  downloadConsentTemplate();
                  downloadMOATemplate();
                  downloadEndorsementTemplate();
                }}
              >
                Download All Templates
              </Button>
            </div>
          </Card>
        </div>
      </div>

      <ComposeModal
        isOpen={composeOpen}
        onClose={() => setComposeOpen(false)}
        documentName={activeField ? `${activeConfig.label} — ${activeField}` : activeConfig.label}
        initialContent={activeField ? (mergedFields[activeField] || '') : ''}
        templateHints={activeField ? [activeField] : []}
        onApply={handleApply}
      />
    </div>
  );
};
