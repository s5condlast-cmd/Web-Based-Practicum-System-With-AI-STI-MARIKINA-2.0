import React, { useState } from 'react';
import { downloadConsentTemplate } from '@/src/utils/templateGenerator';
import { Card } from '@/src/components/ui/Card';
import { Badge } from '@/src/components/ui/Badge';
import { Button } from '@/src/components/ui/Button';
import { 
  Upload, 
  FileUp, 
  MessageSquare, 
  Clock,
  CheckCircle2,
  AlertCircle,
  UserCheck,
  Download,
  FileText
} from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { PaperWrapper } from '@/src/components/templates/PaperWrapper';
import { ConsentPreview } from '@/src/components/templates/ConsentPreview';
import { ComposeModal } from '@/src/components/compose/ComposeModal';

export const LetterOfConsent = () => {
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
      'Student Full Name': 'John Dwayne B. Guaniso',
      'Parent/Guardian Full Name': 'Mary Jane B. Guaniso',
      'Company Name': 'Tech Solutions Inc.',
      'Company Address': '289 L. de Guzman Street, Concepcion I, Marikina City, 1807 Metro Manila',
      'Date': new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
    }));
  };

  return (
    <div className="space-y-6 pb-12">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left column - Document Preview */}
        <div className="lg:col-span-2 space-y-4">
          <PaperWrapper 
            title="Official Consent Form Template" 
            onDownload={downloadConsentTemplate} 
            metadata={{ type: 'DOC', version: 'v2.1', size: '280 KB' }}
            onAutoFill={handleAutoFill}
          >
            <ConsentPreview fieldValues={fieldValues} onFieldClick={handleFieldClick} />
          </PaperWrapper>
        </div>

        {/* Right sidebar */}
        <div className="space-y-6">
          <Card title="Upload Letter of Consent">
            <div className="space-y-5">
              <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed bg-zinc-50 dark:bg-zinc-800/50 p-3 rounded-lg border border-zinc-100 dark:border-zinc-800">
                The Letter of Consent is a signed document from your parent or guardian giving permission for you to undergo the On-the-Job Training program. This is required before deployment.
              </p>

              <div className="border border-dashed border-zinc-200 dark:border-zinc-700 rounded-xl p-6 text-center hover:border-zinc-400 dark:hover:border-zinc-600 transition-colors cursor-pointer group">
                <div className="w-12 h-12 bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:scale-105 transition-transform">
                  <Upload size={22} className="text-zinc-500 dark:text-zinc-400" />
                </div>
                <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">Upload Signed Letter of Consent</p>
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
                <Button>Submit for Review</Button>
              </div>
            </div>
          </Card>

          <Card title="Status">
            <div className="space-y-5">
              <div className={cn(
                "flex items-start gap-3 p-3 rounded-lg border",
                "bg-zinc-50 dark:bg-zinc-800/50 border-zinc-100 dark:border-zinc-800"
              )}>
                <div className={cn(
                  "w-9 h-9 rounded-lg flex items-center justify-center shrink-0",
                  status === 'Approved' ? "bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950" :
                  "bg-zinc-200 dark:bg-zinc-700 text-zinc-500 dark:text-zinc-400"
                )}>
                  {status === 'Approved' ? <CheckCircle2 size={18} /> : <Clock size={18} />}
                </div>
                <div>
                  <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                    {status === 'Approved' ? 'Approved' : 'Pending Review'}
                  </p>
                  <p className="text-xs text-zinc-400 dark:text-zinc-500 mt-0.5">No submission yet</p>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-1.5 text-zinc-400 dark:text-zinc-500">
                  <MessageSquare size={13} />
                  <span className="text-[11px] font-medium">Adviser Feedback</span>
                </div>
                <div className="p-3 bg-zinc-50 dark:bg-zinc-800/50 rounded-lg text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  Awaiting your submission.
                </div>
              </div>
            </div>
          </Card>

          <Card title="Submission Info">
            <div className="space-y-3">
              {[
                { label: 'File type', value: 'PDF' },
                { label: 'Max size', value: '10 MB' },
                { label: 'Attempts', value: '0 of 3' },
                { label: 'Deadline', value: 'May 10, 2026' },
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
        documentName={activeField ? `Letter of Consent — ${activeField}` : "Letter of Consent"}
        initialContent={activeField ? (fieldValues[activeField] || '') : ''}
        templateHints={activeField ? [activeField] : ['Parent/Guardian Full Name', 'Student Full Name', 'Company Name', 'Consent Statement']}
        onApply={handleApply}
      />
    </div>
  );
};
