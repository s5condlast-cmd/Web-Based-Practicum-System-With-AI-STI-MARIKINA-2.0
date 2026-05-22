import React, { useState } from 'react';
import { Card } from '@/src/components/ui/Card';
import { Badge } from '@/src/components/ui/Badge';
import { Button } from '@/src/components/ui/Button';
import { Input } from '@/src/components/ui/Input';
import {
  FileUp,
  ClipboardCheck,
  MessageSquare,
  User,
  Send,
  Upload,
  CheckCircle2,
  Building,
  MapPin,
  Phone,
  Clock,
  AlertCircle,
  Sparkles,
  RefreshCw,
  Eye,
  Pen,
  Copy,
  Check,
  AlertTriangle,
  Info,
  Wand2
} from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { motion, AnimatePresence } from 'motion/react';
import { PaperWrapper } from '@/src/components/templates/PaperWrapper';

// AI Suggestion type
interface AISuggestion {
  id: string;
  field: string;
  original: string;
  suggested: string;
  reason: string;
  type: 'correction' | 'completion' | 'format';
  applied: boolean;
}

export const Endorsement = () => {
  const [status] = useState<'Draft' | 'Submitted' | 'Letter Issued' | 'Signed Submitted' | 'Approved'>('Letter Issued');

  // Editable fields
  const [companyName, setCompanyName] = useState('TechCorp Solutions Inc.');
  const [contactPerson, setContactPerson] = useState('Mr. Juan Dela Cruz');
  const [companyAddress, setCompanyAddress] = useState('289 L. de Guzman Street, Concepcion I, Marikina City, 1807 Metro Manila');
  const [contactNumber, setContactNumber] = useState('(02) 8123-4567');

  // Student info (simulated from auth)
  const studentName = 'Alice Mae G. Brown';
  const studentCourse = 'BSIT 402';
  const studentSection = '401';

  // AI states
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [suggestions, setSuggestions] = useState<AISuggestion[]>([]);
  const [showPreview, setShowPreview] = useState(false);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const handleAutoFill = () => {
    setCompanyName('Tech Solutions Inc.');
    setContactPerson('Mr. John Smith');
    setCompanyAddress('289 L. de Guzman Street, Concepcion I, Marikina City, 1807 Metro Manila');
    setContactNumber('(02) 8888-9999');
  };

  const adminComments = [
    { author: 'Admin Office', msg: 'Endorsement request received. Processing within 2-3 business days.', time: 'April 25, 2026' },
    { author: 'Admin Office', msg: 'Reminder: Please claim your letter before May 5.', time: 'April 30, 2026' },
  ];

  // AI Analysis — simulates checking the endorsement fields
  const handleAICheck = () => {
    setIsAnalyzing(true);
    setSuggestions([]);
    setTimeout(() => {
      const mockSuggestions: AISuggestion[] = [
        {
          id: 's1',
          field: 'Company Name',
          original: companyName,
          suggested: companyName.includes('Inc') && !companyName.includes('Inc.')
            ? companyName.replace('Inc', 'Inc.')
            : companyName,
          reason: companyName.includes('Inc') && !companyName.includes('Inc.')
            ? 'Abbreviation "Inc" should have a period: "Inc."'
            : 'Company name format looks correct.',
          type: companyName.includes('Inc') && !companyName.includes('Inc.') ? 'correction' : 'format',
          applied: false
        },
        {
          id: 's2',
          field: 'Contact Person',
          original: contactPerson,
          suggested: contactPerson.startsWith('Mr.') || contactPerson.startsWith('Ms.') || contactPerson.startsWith('Mrs.') || contactPerson.startsWith('Engr.') || contactPerson.startsWith('Dr.')
            ? contactPerson
            : `Mr./Ms. ${contactPerson}`,
          reason: !contactPerson.startsWith('Mr.') && !contactPerson.startsWith('Ms.') && !contactPerson.startsWith('Mrs.') && !contactPerson.startsWith('Engr.') && !contactPerson.startsWith('Dr.')
            ? 'Contact person should include an honorific (Mr., Ms., Engr., etc.)'
            : 'Honorific is present.',
          type: !contactPerson.startsWith('Mr.') && !contactPerson.startsWith('Ms.') && !contactPerson.startsWith('Mrs.') ? 'completion' : 'format',
          applied: false
        },
        {
          id: 's3',
          field: 'Company Address',
          original: companyAddress,
          suggested: companyAddress.includes('Marikina') && !companyAddress.includes('Marikina City')
            ? companyAddress.replace('Marikina', 'Marikina City')
            : companyAddress,
          reason: companyAddress.includes('Marikina') && !companyAddress.includes('Marikina City')
            ? '"Marikina" should be "Marikina City" for the official address format.'
            : 'Address format looks correct.',
          type: 'correction',
          applied: false
        },
        {
          id: 's4',
          field: 'Contact Number',
          original: contactNumber,
          suggested: contactNumber,
          reason: /^\(\d{2,4}\)\s?\d{3,4}-\d{4}$/.test(contactNumber) || /^09\d{9}$/.test(contactNumber)
            ? 'Phone number format is valid.'
            : 'Consider using standard format: (02) XXXX-XXXX or 09XXXXXXXXX.',
          type: 'format',
          applied: false
        },
      ];

      setSuggestions(mockSuggestions);
      setIsAnalyzing(false);
    }, 1500);
  };

  const applySuggestion = (id: string) => {
    setSuggestions(prev => prev.map(s => {
      if (s.id === id) {
        // Apply the suggestion to the corresponding field
        switch (s.field) {
          case 'Company Name': setCompanyName(s.suggested); break;
          case 'Contact Person': setContactPerson(s.suggested); break;
          case 'Company Address': setCompanyAddress(s.suggested); break;
          case 'Contact Number': setContactNumber(s.suggested); break;
        }
        return { ...s, applied: true };
      }
      return s;
    }));
  };

  const issuesCount = suggestions.filter(s => s.original !== s.suggested && !s.applied).length;

  // Generate the endorsement letter preview
  const generateLetterContent = () => {
    const today = new Date();
    const dateStr = today.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
    return {
      date: dateStr,
      to: contactPerson,
      company: companyName,
      address: companyAddress,
      body: `Dear ${contactPerson},\n\nGreetings of peace!\n\nWe are pleased to endorse ${studentName}, a student of demo STI Marikina currently enrolled in ${studentCourse}-${studentSection}, to undergo On-the-Job Training (OJT) / Practicum at ${companyName}.\n\nThe student is required to complete a minimum of 460 hours of industry immersion as part of the academic requirement for the program.\n\nWe humbly request your kind consideration in accepting the student and providing a meaningful learning experience.\n\nFor any concerns or coordination, please do not hesitate to contact us at (02) 8682-1234 or email practicum@stimarikina.edu.ph.\n\nThank you for your continued support to our academic programs.\n\nRespectfully,`,
      signatory: 'PRACTICUM COORDINATOR\n demo STI Marikina'
    };
  };

  const handleCopy = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 1500);
  };

  return (
    <div className="space-y-6 pb-12">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main */}
        <div className="lg:col-span-2 space-y-5">
          {/* Step 1: Request with AI Editor */}
          <Card title="Step 1 — Request Endorsement Letter"
            action={
              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  icon={<Wand2 size={14} className="text-amber-500" />}
                  onClick={handleAutoFill}
                >
                  Auto-fill
                </Button>
                <Button
                  size="sm"
                  variant={suggestions.length > 0 ? "outline" : "secondary"}
                  icon={isAnalyzing ? <RefreshCw size={14} className="animate-spin" /> : <Sparkles size={14} />}
                  onClick={handleAICheck}
                  disabled={isAnalyzing}
                >
                  {isAnalyzing ? 'Checking...' : suggestions.length > 0 ? 'Re-check' : 'Check'}
                </Button>
              </div>
            }
          >
            <div className="space-y-5">
              <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed bg-zinc-50 dark:bg-zinc-800/50 p-3 rounded-lg border border-zinc-100 dark:border-zinc-800">
                Provide the details of the company where you will conduct your practicum. Use <strong className="text-black dark:text-white">AI Check</strong> to validate your entries before submitting.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="Company Name"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  icon={<Building size={14} />}
                />
                <Input
                  label="Contact Person"
                  value={contactPerson}
                  onChange={(e) => setContactPerson(e.target.value)}
                  icon={<User size={14} />}
                />
                <Input
                  label="Company Address"
                  value={companyAddress}
                  onChange={(e) => setCompanyAddress(e.target.value)}
                  icon={<MapPin size={14} />}
                />
                <Input
                  label="Contact Number"
                  value={contactNumber}
                  onChange={(e) => setContactNumber(e.target.value)}
                  icon={<Phone size={14} />}
                />
              </div>

              {/* AI Suggestions Panel */}
              <AnimatePresence>
                {suggestions.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="border border-zinc-200 dark:border-zinc-800 rounded-xl overflow-hidden">
                      <div className="p-3 bg-zinc-50 dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Sparkles size={14} className="text-black dark:text-white" />
                          <span className="text-[10px] font-bold text-black dark:text-white uppercase tracking-wider">AI Field Analysis</span>
                          {issuesCount > 0 && (
                            <Badge variant="warning" className="text-[9px]">{issuesCount} Suggestion{issuesCount > 1 ? 's' : ''}</Badge>
                          )}
                          {issuesCount === 0 && suggestions.length > 0 && (
                            <Badge variant="success" className="text-[9px]">All Clear</Badge>
                          )}
                        </div>
                      </div>
                      <div className="divide-y divide-zinc-100 dark:divide-zinc-800/50">
                        {suggestions.map((s, i) => {
                          const hasChange = s.original !== s.suggested;
                          return (
                            <motion.div
                              key={s.id}
                              initial={{ opacity: 0, x: -8 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: i * 0.08 }}
                              className={cn(
                                "p-3 flex items-start gap-3",
                                s.applied ? "bg-zinc-50/50 dark:bg-zinc-900/50" : "bg-white dark:bg-zinc-950"
                              )}
                            >
                              <div className={cn(
                                "mt-0.5 shrink-0",
                                hasChange && !s.applied ? "text-zinc-700 dark:text-zinc-200" : "text-zinc-400 dark:text-zinc-500"
                              )}>
                                {s.applied ? <CheckCircle2 size={14} /> : hasChange ? <AlertTriangle size={14} /> : <CheckCircle2 size={14} />}
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 mb-1">
                                  <span className="text-[10px] font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">{s.field}</span>
                                  {s.applied && <Badge variant="success" className="text-[8px]">Applied</Badge>}
                                </div>
                                <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">{s.reason}</p>
                                {hasChange && !s.applied && (
                                  <div className="mt-2 flex items-center gap-2">
                                    <div className="flex-1 p-2 bg-zinc-50 dark:bg-zinc-900 rounded-md border border-zinc-100 dark:border-zinc-800">
                                      <span className="text-[10px] text-zinc-400 font-medium block mb-0.5">Suggested:</span>
                                      <span className="text-xs font-semibold text-black dark:text-white">{s.suggested}</span>
                                    </div>
                                    <Button
                                      size="sm"
                                      variant="primary"
                                      className="shrink-0 text-[10px] px-3"
                                      onClick={() => applySuggestion(s.id)}
                                    >
                                      Apply
                                    </Button>
                                  </div>
                                )}
                              </div>
                            </motion.div>
                          );
                        })}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="flex items-center justify-between pt-2 border-t border-zinc-100 dark:border-zinc-800">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowPreview(!showPreview)}
                  icon={showPreview ? <Pen size={14} /> : <Eye size={14} />}
                >
                  {showPreview ? 'Back to Form' : 'Template sent by Admin'}
                </Button>
                <Button icon={<Send size={14} />}>Submit Request</Button>
              </div>
            </div>
          </Card>

          {/* Letter Preview */}
          <AnimatePresence>
            {showPreview && (
              <motion.div
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
              >
                <PaperWrapper 
                  title="Official Endorsement Preview" 
                  onDownload={() => {}} 
                  className="mb-5"
                  metadata={{ type: 'DOC', version: 'v1.0', size: '120 KB' }}
                  onAutoFill={handleAutoFill}
                >
                  <div className="max-w-2xl mx-auto space-y-6 text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                    <p className="text-right text-xs text-zinc-500">{generateLetterContent().date}</p>

                    <div className="space-y-0.5">
                      <p className="font-semibold text-black dark:text-white">{contactPerson}</p>
                      <p>{companyName}</p>
                      <p>{companyAddress}</p>
                    </div>

                    <div className="whitespace-pre-line">
                      {generateLetterContent().body}
                    </div>

                    <div className="pt-8 space-y-1">
                      <div className="w-48 border-b border-zinc-300 dark:border-zinc-700 mb-1" />
                      <p className="text-xs font-bold text-black dark:text-white uppercase tracking-wider">Practicum Coordinator</p>
                      <p className="text-xs text-zinc-400">demo STI Marikina</p>
                    </div>
                  </div>
                </PaperWrapper>
              </motion.div>
            )}
          </AnimatePresence>


        </div>

        {/* Right sidebar */}
        <div className="space-y-6">
          {/* Step 2: Upload Signed - MOVED TO SIDEBAR */}
          <Card title="Step 2 — Submit Signed Acceptance">
            <div className="space-y-5">
              <div className="border border-dashed border-zinc-200 dark:border-zinc-700 rounded-xl p-6 text-center hover:border-zinc-400 dark:hover:border-zinc-600 transition-colors cursor-pointer group">
                <div className="w-12 h-12 bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:scale-105 transition-transform">
                  <Upload size={22} className="text-zinc-500 dark:text-zinc-400" />
                </div>
                <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">Upload Signed Copy</p>
                <p className="text-xs text-zinc-400 dark:text-zinc-500 mb-4">PDF · Max 10MB</p>
                <Button variant="secondary" size="sm">Select File</Button>
              </div>
              <Button className="w-full" icon={<CheckCircle2 size={14} />}>Submit Signed Copy</Button>
            </div>
          </Card>

          {/* Status tracking */}
          <Card title="Tracking">
            <div className="space-y-4">


              {/* Progress steps */}
              <div className="space-y-0">
                {[
                  { label: 'Request submitted', done: true },
                  { label: 'Admin review', done: true },
                  { label: 'Letter issued', done: status === 'Letter Issued' || status === 'Signed Submitted' || status === 'Approved' },
                  { label: 'Signed copy uploaded', done: status === 'Signed Submitted' || status === 'Approved' },
                  { label: 'Final approval', done: status === 'Approved' },
                ].map((step, i) => (
                  <div key={i} className="flex items-center gap-3 py-1.5">
                    <div className={cn(
                      "w-5 h-5 rounded-full flex items-center justify-center shrink-0 border text-xs",
                      step.done
                        ? "bg-zinc-900 dark:bg-zinc-100 border-zinc-900 dark:border-zinc-100 text-white dark:text-zinc-950"
                        : "bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-700"
                    )}>
                      {step.done && '✓'}
                    </div>
                    <span className={cn(
                      "text-xs",
                      step.done ? "text-zinc-700 dark:text-zinc-300" : "text-zinc-400 dark:text-zinc-500"
                    )}>{step.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </Card>



          {/* Admin / Office Comments */}
          <Card title="Admin Comments">
            <div className="space-y-3">
              {adminComments.map((comment, i) => (
                <div key={i} className={cn(
                  "p-3 rounded-lg border text-sm space-y-1.5",
                  i === adminComments.length - 1
                    ? "bg-zinc-100 dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700 border-l-2 border-l-zinc-900 dark:border-l-zinc-100"
                    : "bg-zinc-50 dark:bg-zinc-800/50 border-zinc-100 dark:border-zinc-800"
                )}>
                  <div className="flex justify-between items-start">
                    <span className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">{comment.author}</span>
                    <span className="text-[10px] text-zinc-400 dark:text-zinc-500 shrink-0 ml-2">{comment.time}</span>
                  </div>
                  <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">{comment.msg}</p>
                </div>
              ))}
            </div>
          </Card>

          {/* Submission info */}
          <Card title="Submission Info">
            <div className="space-y-3">
              {[
                { label: 'File type', value: 'PDF' },
                { label: 'Max size', value: '10 MB' },
                { label: 'Status', value: status },
                { label: 'Deadline', value: 'May 15, 2026' },
              ].map((item, i) => (
                <div key={i} className="flex justify-between items-center">
                  <span className="text-xs text-zinc-400 dark:text-zinc-500">{item.label}</span>
                  <span className="text-xs font-medium text-zinc-700 dark:text-zinc-300">{item.value}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
