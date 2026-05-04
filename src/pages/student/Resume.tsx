import React, { useState } from 'react';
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
  FileText
} from 'lucide-react';
import { cn } from '@/src/lib/utils';

export const Resume = () => {
  const [status] = useState<'Pending' | 'Approved' | 'Returned'>('Pending');

  return (
    <div className="space-y-6 pb-12">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Upload area */}
        <div className="lg:col-span-2 space-y-6">
          <Card title="Upload Resume">
            <div className="space-y-5">
              <div className="border border-dashed border-zinc-200 dark:border-zinc-700 rounded-xl p-8 text-center hover:border-zinc-400 dark:hover:border-zinc-600 transition-colors cursor-pointer group">
                <div className="w-12 h-12 bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:scale-105 transition-transform">
                  <Upload size={22} className="text-zinc-500 dark:text-zinc-400" />
                </div>
                <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">Drop your CV/Resume here</p>
                <p className="text-xs text-zinc-400 dark:text-zinc-500 mb-4">PDF preferred · Max 10MB</p>
                <Button variant="secondary" size="sm">Select File</Button>
              </div>

              <div className="flex justify-end pt-2 border-t border-zinc-100 dark:border-zinc-800">
                <Button id="btn-submit-resume">Submit for Review</Button>
              </div>
            </div>
          </Card>

          {/* Guidelines - fills empty space */}
          <Card title="Resume Guidelines">
            <div className="space-y-3">
              {[
                'Include your full legal name, contact details, and student ID',
                'List your educational background in reverse chronological order',
                'Add any relevant skills, certifications, or seminars attended',
                'Ensure the document is properly formatted (no spelling errors)',
                'Save as PDF before uploading — other formats are not accepted',
              ].map((tip, i) => (
                <div key={i} className="flex gap-3 items-start">
                  <span className="text-xs font-medium text-zinc-400 dark:text-zinc-500 mt-0.5 tabular-nums w-5 shrink-0">{i + 1}.</span>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">{tip}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Status sidebar */}
        <div className="space-y-6">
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
    </div>
  );
};
