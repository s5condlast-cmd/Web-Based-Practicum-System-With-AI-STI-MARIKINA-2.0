import React, { useState } from 'react';
import { Card } from '@/src/components/ui/Card';
import { Badge } from '@/src/components/ui/Badge';
import { Button } from '@/src/components/ui/Button';
import { 
  FileUp, 
  MessageSquare, 
  ShieldCheck,
  Clock,
  AlertCircle,
  Upload,
  Info
} from 'lucide-react';
import { cn } from '@/src/lib/utils';

export const MOA = () => {
  const [status] = useState<'Pending' | 'Approved' | 'Returned'>('Returned');

  return (
    <div className="space-y-6 pb-12">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Upload */}
        <div className="lg:col-span-2 space-y-6">
          <Card title="Upload MOA Document">
            <div className="space-y-5">
              <div className="border border-dashed border-zinc-200 dark:border-zinc-700 rounded-xl p-8 text-center hover:border-zinc-400 dark:hover:border-zinc-600 transition-colors cursor-pointer group">
                <div className="w-12 h-12 bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:scale-105 transition-transform">
                  <Upload size={22} className="text-zinc-500 dark:text-zinc-400" />
                </div>
                <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">Upload Signed MOA</p>
                <p className="text-xs text-zinc-400 dark:text-zinc-500 mb-4">PDF only · Max 20MB</p>
                <Button variant="secondary" size="sm">Select File</Button>
              </div>

              <div className="flex justify-end pt-2 border-t border-zinc-100 dark:border-zinc-800">
                <Button icon={<ShieldCheck size={14} />}>Submit for Processing</Button>
              </div>
            </div>
          </Card>

          {/* MOA Checklist */}
          <Card title="Document Checklist">
            <div className="space-y-3">
              {[
                { text: 'All 6 pages of the MOA template are included', checked: true },
                { text: 'Company representative has signed on the last page', checked: true },
                { text: 'Each page is initialed by the signatory', checked: false },
                { text: 'School coordinator signature is present', checked: true },
                { text: 'Document is scanned in high resolution (300 DPI)', checked: false },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className={cn(
                    "w-5 h-5 rounded flex items-center justify-center shrink-0 border",
                    item.checked 
                      ? "bg-zinc-900 dark:bg-zinc-100 border-zinc-900 dark:border-zinc-100 text-white dark:text-zinc-950" 
                      : "bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-700"
                  )}>
                    {item.checked && <span className="text-xs">✓</span>}
                  </div>
                  <p className={cn(
                    "text-sm leading-relaxed",
                    item.checked ? "text-zinc-600 dark:text-zinc-400" : "text-zinc-900 dark:text-zinc-100 font-medium"
                  )}>{item.text}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Status */}
        <div className="space-y-6">
          <Card title="Review Status">
            <div className="space-y-5">
              <div className={cn(
                "flex items-start gap-3 p-3 rounded-lg border",
                status === 'Returned' ? "bg-zinc-50 dark:bg-zinc-800/50 border-zinc-200 dark:border-zinc-700" :
                "bg-zinc-50 dark:bg-zinc-800/50 border-zinc-100 dark:border-zinc-800"
              )}>
                <div className={cn(
                  "w-9 h-9 rounded-lg flex items-center justify-center shrink-0",
                  status !== 'Pending' ? "bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950" :
                  "bg-zinc-200 dark:bg-zinc-700 text-zinc-500 dark:text-zinc-400"
                )}>
                  {status === 'Approved' ? <ShieldCheck size={18} /> : status === 'Pending' ? <Clock size={18} /> : <AlertCircle size={18} />}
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
                <div className={cn(
                  "p-3 rounded-lg text-sm leading-relaxed",
                  status === 'Returned'
                    ? "bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100 border-l-2 border-l-zinc-900 dark:border-l-zinc-100"
                    : "bg-zinc-50 dark:bg-zinc-800/50 text-zinc-600 dark:text-zinc-400"
                )}>
                  {status === 'Approved' && "Legal partnership successfully registered."}
                  {status === 'Pending' && "Waiting for legal team to verify signatures."}
                  {status === 'Returned' && "The signatory must initial every page. Please re-scan with all 6 pages."}
                </div>
              </div>

              {status === 'Returned' && (
                <Button variant="primary" className="w-full" icon={<FileUp size={16} />}>
                  Upload Revised File
                </Button>
              )}
            </div>
          </Card>

          <Card title="Submission Info">
            <div className="space-y-3">
              {[
                { label: 'Required pages', value: '6' },
                { label: 'File type', value: 'PDF' },
                { label: 'Max size', value: '20 MB' },
                { label: 'Attempts', value: '2 of 3' },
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
