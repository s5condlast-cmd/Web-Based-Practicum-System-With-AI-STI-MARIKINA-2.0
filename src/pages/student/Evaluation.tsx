import React, { useState } from 'react';
import { Card } from '@/src/components/ui/Card';
import { Badge } from '@/src/components/ui/Badge';
import { Button } from '@/src/components/ui/Button';
import { 
  FileUp, 
  ShieldCheck,
  History,
  AlertCircle,
  Upload,
  Lock,
  BookOpen,
  Clock
} from 'lucide-react';
import { cn } from '@/src/lib/utils';

export const Evaluation = () => {
  const [status] = useState<'Locked' | 'Pending' | 'Approved'>('Locked');

  return (
    <div className="space-y-6 pb-12">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Upload */}
        <div className="lg:col-span-2 space-y-6">
          <Card title="Final Performance Evaluation">
            <div className="space-y-5">
              <div className="flex items-start gap-3 p-3 bg-zinc-50 dark:bg-zinc-800/50 rounded-lg border border-zinc-100 dark:border-zinc-800">
                <AlertCircle size={16} className="text-zinc-400 mt-0.5 shrink-0" />
                <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
                  This document is issued by your supervisor at the end of your practicum (460 total hours, 123 hours per semester). It contains your final numerical and descriptive ratings.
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
                    <span className="text-xs font-medium text-zinc-400 dark:text-zinc-500">Unlocks at 460 hours</span>
                  </div>
                )}
                <div className="relative z-10">
                  <div className="w-12 h-12 bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl flex items-center justify-center mx-auto mb-3">
                    <Upload size={22} className="text-zinc-500 dark:text-zinc-400" />
                  </div>
                  <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">Upload Final Appraisal</p>
                  <p className="text-xs text-zinc-400 dark:text-zinc-500 mb-4">PDF only · Max 5MB</p>
                  <Button variant="secondary" size="sm" disabled={status === 'Locked'}>Select File</Button>
                </div>
              </div>

              <div className="flex justify-end pt-2 border-t border-zinc-100 dark:border-zinc-800">
                <Button disabled={status === 'Locked'}>Submit Evaluation</Button>
              </div>
            </div>
          </Card>

          {/* What to expect */}
          <Card title="What to Expect">
            <div className="space-y-4">
              {[
                { step: '1', title: 'Complete 460 practicum hours', desc: 'This page will unlock once your DTR logs confirm you have reached the required hours.' },
                { step: '2', title: 'Supervisor fills out the evaluation form', desc: 'Your company supervisor will rate your performance, attitude, and technical skills.' },
                { step: '3', title: 'Scan and upload the signed form', desc: 'Digitize the completed form and submit it here for your adviser to verify.' },
                { step: '4', title: 'Adviser reviews and finalizes your grade', desc: 'Your practicum grade is computed based on this evaluation and your journal entries.' },
              ].map((item) => (
                <div key={item.step} className="flex gap-4 items-start">
                  <div className="w-7 h-7 rounded-lg bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center shrink-0 text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                    {item.step}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">{item.title}</p>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Status */}
        <div className="space-y-6">
          <Card title="Grading Status">
            <div className="flex items-start gap-3 p-3 bg-zinc-50 dark:bg-zinc-800/50 rounded-lg border border-zinc-100 dark:border-zinc-800">
              <div className="w-9 h-9 rounded-lg bg-zinc-200 dark:bg-zinc-700 text-zinc-400 dark:text-zinc-500 flex items-center justify-center shrink-0">
                <History size={18} />
              </div>
              <div>
                <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">Not yet available</p>
                <p className="text-xs text-zinc-400 dark:text-zinc-500 mt-0.5">Post-deployment activity</p>
              </div>
            </div>
          </Card>

          <Card title="Hours Progress">
            <div className="space-y-3">
              <div className="flex justify-between items-end">
                <span className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 tabular-nums">123</span>
                <span className="text-xs text-zinc-400 dark:text-zinc-500">of 460 total hours</span>
              </div>
              <div className="h-2 bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden">
                <div className="h-full bg-zinc-900 dark:bg-zinc-100 rounded-full" style={{ width: '26%' }} />
              </div>
              <div className="text-xs text-zinc-500 dark:text-zinc-400 space-y-1">
                <p>123 hours required per semester</p>
                <p>Estimated unlock: <span className="font-medium text-zinc-700 dark:text-zinc-300">June 20, 2026</span></p>
              </div>
            </div>
          </Card>

          <Card title="Submission Info">
            <div className="space-y-3">
              {[
                { label: 'File type', value: 'PDF' },
                { label: 'Max size', value: '5 MB' },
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
