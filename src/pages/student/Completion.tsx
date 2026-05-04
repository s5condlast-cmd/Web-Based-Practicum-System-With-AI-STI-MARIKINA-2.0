import React, { useState } from 'react';
import { Card } from '@/src/components/ui/Card';
import { Badge } from '@/src/components/ui/Badge';
import { Button } from '@/src/components/ui/Button';
import { 
  Upload, 
  FileUp, 
  MessageSquare, 
  Clock,
  CheckCircle2,
  Award,
  Lock
} from 'lucide-react';
import { cn } from '@/src/lib/utils';

export const Completion = () => {
  const [status] = useState<'Locked' | 'Pending' | 'Approved'>('Locked');

  return (
    <div className="space-y-6 pb-12">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Letter of Recognition */}
          <Card title="Letter of Recognition">
            <div className="space-y-5">
              <div className="flex items-start gap-3 p-3 bg-zinc-50 dark:bg-zinc-800/50 rounded-lg border border-zinc-100 dark:border-zinc-800">
                <Award size={16} className="text-zinc-400 mt-0.5 shrink-0" />
                <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
                  The Letter of Recognition is issued by your host company acknowledging the completion of your OJT. Upload the scanned copy once received.
                </p>
              </div>

              <div className={cn(
                "border border-dashed rounded-xl p-8 text-center transition-colors relative overflow-hidden",
                status === 'Locked' 
                  ? "border-zinc-200 dark:border-zinc-800 cursor-not-allowed" 
                  : "border-zinc-200 dark:border-zinc-700 hover:border-zinc-400 dark:hover:border-zinc-600 cursor-pointer group"
              )}>
                {status === 'Locked' && (
                  <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-white/80 dark:bg-zinc-950/80 backdrop-blur-[1px]">
                    <Lock size={24} className="text-zinc-300 dark:text-zinc-600 mb-2" />
                    <span className="text-xs font-medium text-zinc-400 dark:text-zinc-500">Available after OJT completion</span>
                  </div>
                )}
                <div className="relative z-10">
                  <div className="w-12 h-12 bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl flex items-center justify-center mx-auto mb-3">
                    <Upload size={22} className="text-zinc-500 dark:text-zinc-400" />
                  </div>
                  <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">Upload Letter of Recognition</p>
                  <p className="text-xs text-zinc-400 dark:text-zinc-500 mb-4">PDF only · Max 5MB</p>
                  <Button variant="secondary" size="sm" disabled={status === 'Locked'}>Select File</Button>
                </div>
              </div>

              <div className="flex justify-end pt-2 border-t border-zinc-100 dark:border-zinc-800">
                <Button disabled={status === 'Locked'}>Submit Letter</Button>
              </div>
            </div>
          </Card>

          {/* Certification */}
          <Card title="OJT Certification">
            <div className="space-y-5">
              <div className="flex items-start gap-3 p-3 bg-zinc-50 dark:bg-zinc-800/50 rounded-lg border border-zinc-100 dark:border-zinc-800">
                <Award size={16} className="text-zinc-400 mt-0.5 shrink-0" />
                <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
                  The OJT Certification is the official document certifying that you have successfully completed the required practicum hours. Upload the scanned signed copy.
                </p>
              </div>

              <div className={cn(
                "border border-dashed rounded-xl p-8 text-center transition-colors relative overflow-hidden",
                status === 'Locked' 
                  ? "border-zinc-200 dark:border-zinc-800 cursor-not-allowed" 
                  : "border-zinc-200 dark:border-zinc-700 hover:border-zinc-400 dark:hover:border-zinc-600 cursor-pointer group"
              )}>
                {status === 'Locked' && (
                  <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-white/80 dark:bg-zinc-950/80 backdrop-blur-[1px]">
                    <Lock size={24} className="text-zinc-300 dark:text-zinc-600 mb-2" />
                    <span className="text-xs font-medium text-zinc-400 dark:text-zinc-500">Available after OJT completion</span>
                  </div>
                )}
                <div className="relative z-10">
                  <div className="w-12 h-12 bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl flex items-center justify-center mx-auto mb-3">
                    <Upload size={22} className="text-zinc-500 dark:text-zinc-400" />
                  </div>
                  <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">Upload OJT Certification</p>
                  <p className="text-xs text-zinc-400 dark:text-zinc-500 mb-4">PDF only · Max 5MB</p>
                  <Button variant="secondary" size="sm" disabled={status === 'Locked'}>Select File</Button>
                </div>
              </div>

              <div className="flex justify-end pt-2 border-t border-zinc-100 dark:border-zinc-800">
                <Button disabled={status === 'Locked'}>Submit Certification</Button>
              </div>
            </div>
          </Card>
        </div>

        <div className="space-y-6">
          <Card title="Completion Status">
            <div className="space-y-4">
              {[
                { label: 'Letter of Recognition', done: false },
                { label: 'OJT Certification', done: false },
                { label: 'Final Evaluation', done: false },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className={cn(
                    "w-5 h-5 rounded flex items-center justify-center shrink-0 border",
                    item.done 
                      ? "bg-zinc-900 dark:bg-zinc-100 border-zinc-900 dark:border-zinc-100 text-white dark:text-zinc-950" 
                      : "bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-700"
                  )}>
                    {item.done && <span className="text-xs">✓</span>}
                  </div>
                  <span className={cn(
                    "text-sm",
                    item.done ? "text-zinc-600 dark:text-zinc-400" : "text-zinc-900 dark:text-zinc-100"
                  )}>{item.label}</span>
                </div>
              ))}
            </div>
          </Card>

          <Card title="Submission Info">
            <div className="space-y-3">
              {[
                { label: 'File type', value: 'PDF' },
                { label: 'Max size', value: '5 MB each' },
                { label: 'Status', value: 'Locked' },
                { label: 'Prerequisite', value: '460 hours' },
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
