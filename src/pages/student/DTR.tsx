import React, { useState } from 'react';
import { Card } from '@/src/components/ui/Card';
import { Badge } from '@/src/components/ui/Badge';
import { Button } from '@/src/components/ui/Button';
import { 
  Upload, 
  Send,
  Calendar,
  Clock,
  CheckCircle2,
  AlertCircle,
  MessageSquare,
  FileUp
} from 'lucide-react';
import { cn } from '@/src/lib/utils';

export const DTR: React.FC = () => {
  const history = [
    { period: 'October 2024', date: 'Nov 1, 2024', status: 'Pending', feedback: 'Awaiting adviser review.' },
    { period: 'September 2024', date: 'Oct 15, 2024', status: 'Approved', feedback: 'Signatures verified.' },
    { period: 'August 2024', date: 'Sep 1, 2024', status: 'Returned', feedback: 'Missing supervisor signature on page 2.' },
  ];

  return (
    <div className="space-y-6 pb-12">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Upload area */}
        <div className="lg:col-span-2">
          <Card title="Submit Monthly DTR">
            <div className="space-y-5">
              {/* Period selector */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1.5 block">Start Date</label>
                  <input type="date" defaultValue="2026-04-01" className="w-full h-10 px-3 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg text-sm font-medium text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-zinc-900/10 dark:focus:ring-zinc-100/10" />
                </div>
                <div>
                  <label className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1.5 block">End Date</label>
                  <input type="date" defaultValue="2026-04-30" className="w-full h-10 px-3 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg text-sm font-medium text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-zinc-900/10 dark:focus:ring-zinc-100/10" />
                </div>
                <div>
                  <label className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1.5 block">Submission Date</label>
                  <div className="h-10 px-3 bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-800 rounded-lg text-sm font-medium text-zinc-700 dark:text-zinc-300 flex items-center gap-2">
                    <Calendar size={14} className="text-zinc-400 shrink-0" />
                    {new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </div>
                </div>
              </div>

              {/* Drop zone */}
              <div className="border border-dashed border-zinc-200 dark:border-zinc-700 rounded-xl p-8 text-center hover:border-zinc-400 dark:hover:border-zinc-600 transition-colors cursor-pointer group">
                <div className="w-12 h-12 bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:scale-105 transition-transform">
                  <Upload size={22} className="text-zinc-500 dark:text-zinc-400" />
                </div>
                <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">Upload Digitized DTR</p>
                <p className="text-xs text-zinc-400 dark:text-zinc-500 mb-4">PDF or high-res image · Max 10MB</p>
                <Button variant="secondary" size="sm">Select File</Button>
              </div>

              <div className="flex justify-end pt-2 border-t border-zinc-100 dark:border-zinc-800">
                <Button id="btn-submit-dtr" icon={<Send size={14} />}>Submit Monthly DTR</Button>
              </div>
            </div>
          </Card>
        </div>

        {/* History sidebar */}
        <div>
          <Card title="Submission History">
            <div className="space-y-1">
              {history.map((item, i) => (
                <div key={i} className="p-3 rounded-lg hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors space-y-2">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">{item.period}</p>
                      <p className="text-[11px] text-zinc-400 dark:text-zinc-500 mt-0.5">{item.date}</p>
                    </div>
                    <Badge variant={item.status === 'Approved' ? 'success' : item.status === 'Returned' ? 'error' : 'warning'}>
                      {item.status}
                    </Badge>
                  </div>
                  <div className={cn(
                    "flex items-start gap-2 p-2.5 rounded-lg text-xs",
                    item.status === 'Returned'
                      ? "bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700"
                      : "bg-zinc-50 dark:bg-zinc-800/50"
                  )}>
                    <MessageSquare size={12} className="text-zinc-400 shrink-0 mt-0.5" />
                    <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">{item.feedback}</p>
                  </div>
                  {item.status === 'Returned' && (
                    <Button variant="primary" size="sm" className="w-full" icon={<FileUp size={14} />}>Upload Fix</Button>
                  )}
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
