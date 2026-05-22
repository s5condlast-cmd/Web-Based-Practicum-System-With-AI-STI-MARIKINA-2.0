import React, { useState } from 'react';
import { downloadResumeTemplate } from '@/src/utils/templateGenerator';
import { Card } from '@/src/components/ui/Card';
import { Badge } from '@/src/components/ui/Badge';
import { Button } from '@/src/components/ui/Button';
import { 
  FileUp, 
  MessageSquare, 
  Clock,
  CheckCircle2,
  AlertCircle,
  Upload,
  Info,
  FileText,
  Download
} from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { PaperWrapper } from '@/src/components/templates/PaperWrapper';
import { ResumePreview } from '@/src/components/templates/ResumePreview';
import { ComposeModal } from '@/src/components/compose/ComposeModal';

export const Resume = () => {
  const [status] = useState<'Pending' | 'Approved' | 'Returned'>('Pending');
  const [isUrgent, setIsUrgent] = useState(false);
  const [composeOpen, setComposeOpen] = useState(false);
  const [activeField, setActiveField] = useState('');
  const [fieldValues, setFieldValues] = useState<Record<string, string>>({});

  const handleFieldClick = (label: string) => {
    setActiveField(label);
    setComposeOpen(true);
  };

  const handleApply = (content: string) => {
    if (activeField) {
      setFieldValues(prev => ({ ...prev, [activeField]: content }));
    }
    setComposeOpen(false);
    setActiveField('');
  };

  const handleAutoFill = () => {
    setFieldValues(prev => ({
      ...prev,
      'Full Name': 'John Dwayne B. Guaniso',
      'Contact Info': 'student@practicum.edu | (0912) 345-6789',
      'Address': '289 L. de Guzman Street, Concepcion I, Marikina City, 1807 Metro Manila',
      'Degree Program': 'Bachelor of Science in Information Technology'
    }));
  };

  return (
    <div className="space-y-6 pb-12">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left column - Document Preview */}
        <div className="lg:col-span-2 space-y-4">
          <PaperWrapper 
            title="Official Resume Template" 
            onDownload={downloadResumeTemplate} 
            metadata={{ type: 'DOCX', version: 'v1.0', size: '320 KB' }}
            onAutoFill={handleAutoFill}
          >
            <ResumePreview fieldValues={fieldValues} onFieldClick={handleFieldClick} />
          </PaperWrapper>
        </div>

        {/* Right sidebar */}
        <div className="space-y-6">
          <Card title="Upload Resume">
            <div className="space-y-5">
              <div className="border border-dashed border-zinc-200 dark:border-zinc-700 rounded-xl p-6 text-center hover:border-zinc-400 dark:hover:border-zinc-600 transition-colors cursor-pointer group">
                <div className="w-12 h-12 bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:scale-105 transition-transform">
                  <Upload size={22} className="text-zinc-500 dark:text-zinc-400" />
                </div>
                <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">Drop your CV/Resume here</p>
                <p className="text-xs text-zinc-400 dark:text-zinc-500 mb-4">PDF preferred · Max 10MB</p>
                <Button variant="secondary" size="sm">Select File</Button>
              </div>

              <div className="flex flex-col gap-3 pt-2 border-t border-zinc-100 dark:border-zinc-800">
                <button 
                  onClick={() => setIsUrgent(!isUrgent)}
                  className={cn(
                    "flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all border",
                    isUrgent 
                      ? "bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 border-zinc-900 dark:border-zinc-100" 
                      : "bg-white dark:bg-zinc-900 text-zinc-400 dark:text-zinc-500 border-zinc-200 dark:border-zinc-800 hover:border-zinc-400"
                  )}
                >
                  <AlertCircle size={14} className={cn(isUrgent ? "animate-pulse" : "")} />
                  {isUrgent ? "High Priority Enabled" : "Mark as Urgent"}
                </button>
                <Button id="btn-submit-resume">Submit for Review</Button>
              </div>
            </div>
          </Card>

          <Card title="Status">
            <div className="space-y-5">
              <div className={cn(
                "flex items-start gap-3 p-3 rounded-lg border",
                status === 'Approved' ? "bg-zinc-50 dark:bg-zinc-800/50 border-zinc-200 dark:border-zinc-700" :
                status === 'Returned' ? "bg-zinc-50 dark:bg-zinc-800/50 border-zinc-200 dark:border-zinc-700" :
                "bg-zinc-50 dark:bg-zinc-800/50 border-zinc-100 dark:border-zinc-800"
              )}>
                <div className={cn(
                  "w-9 h-9 rounded-lg flex items-center justify-center shrink-0",
                  status === 'Approved' ? "bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950" :
                  status === 'Returned' ? "bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950" :
                  "bg-zinc-200 dark:bg-zinc-700 text-zinc-500 dark:text-zinc-400"
                )}>
                  {status === 'Approved' ? <CheckCircle2 size={18} /> : status === 'Pending' ? <Clock size={18} /> : <AlertCircle size={18} />}
                </div>
                <div>
                  <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                    {status === 'Approved' ? 'Approved' : status === 'Pending' ? 'Pending Review' : 'Returned'}
                  </p>
                  <p className="text-xs text-zinc-400 dark:text-zinc-500 mt-0.5">Updated April 28, 2026</p>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-1.5 text-zinc-400 dark:text-zinc-500">
                  <MessageSquare size={13} />
                  <span className="text-[11px] font-medium">Adviser Feedback</span>
                </div>
                <div className="p-3 bg-zinc-50 dark:bg-zinc-800/50 rounded-lg text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {status === 'Approved' && "Verification complete. Your profile is now set for deployment."}
                  {status === 'Pending' && "Waiting for adviser to check your submission."}
                  {status === 'Returned' && "Please secure an ink signature from your supervisor."}
                </div>
              </div>

              {status === 'Returned' && (
                <Button variant="primary" className="w-full" icon={<FileUp size={16} />}>
                  Upload Revised File
                </Button>
              )}
            </div>
          </Card>

          {/* Submission info */}
          <Card title="Submission Info">
            <div className="space-y-3">
              {[
                { label: 'File type', value: 'PDF' },
                { label: 'Max size', value: '10 MB' },
                { label: 'Template', value: 'Available ←' },
                { label: 'Attempts', value: '1 of 3' },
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
      
      <ComposeModal
        isOpen={composeOpen}
        onClose={() => setComposeOpen(false)}
        documentName={activeField ? `Resume — ${activeField}` : "Resume"}
        initialContent={activeField ? (fieldValues[activeField] || '') : ''}
        templateHints={activeField ? [activeField] : ['Personal Information', 'Educational Background', 'Skills & Competencies', 'Work Experience', 'References']}
        onApply={handleApply}
      />
    </div>
  );
};
