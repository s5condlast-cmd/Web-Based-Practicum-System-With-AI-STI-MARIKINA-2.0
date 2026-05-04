import React from 'react';
import { Card } from '@/src/components/ui/Card';
import { Badge } from '@/src/components/ui/Badge';
import { 
  CheckCircle, 
  Circle,
  FileText,
  Handshake,
  Calendar,
  BookOpen,
  ClipboardCheck,
  AlertCircle
} from 'lucide-react';

export const ProgressTracker: React.FC = () => {
  const reqs = [
    { title: 'Resume Upload', type: 'Pre-Deployment', icon: FileText, status: 'Approved', percent: 100 },
    { title: 'MOA Document', type: 'Pre-Deployment', icon: Handshake, status: 'Approved', percent: 100 },
    { title: 'Endorsement Letter', type: 'Pre-Deployment', icon: ClipboardCheck, status: 'Pending', percent: 50 },
    { title: 'DTR Submission', type: 'During Practicum', icon: Calendar, status: 'Missing', percent: 0 },
    { title: 'Journal Entries (3)', type: 'During Practicum', icon: BookOpen, status: 'In Progress', percent: 33 },
    { title: 'Final Evaluation', type: 'Post-Deployment', icon: CheckCircle, status: 'Locked', percent: 0 },
  ];

  const overallProgress = 30; // Static calculation representing 30% complete overall

  return (
    <div className="space-y-8 pb-12">
      <Card title="Overall Compliance Tracker" className="bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 border-zinc-800">
        <div className="space-y-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 border-b border-white/10 pb-6">
            <div className="space-y-2">
              <h2 className="text-4xl sm:text-5xl font-semibold tracking-tight">{overallProgress}%</h2>
              <p className="text-xs font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-wide">Total Practicum Completion</p>
            </div>
            <Badge variant="warning" className="bg-zinc-700/20 text-zinc-600 dark:text-zinc-400 border-zinc-700/30">Action Needed</Badge>
          </div>
          
          <div className="space-y-3">
             <div className="flex justify-between items-center text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-wide">
                <span>Progress Bar</span>
                <span>{overallProgress}% / 100%</span>
             </div>
             <div className="h-3 w-full bg-white/10 rounded-full overflow-hidden">
                <div className="h-full bg-white dark:bg-zinc-950 w-[30%] transition-all duration-1000"></div>
             </div>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
           <Card title="Detailed Checklist">
             <div className="flex items-center gap-2 mb-6 p-4 bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-800 rounded-xl">
               <AlertCircle size={16} className="text-zinc-700 dark:text-zinc-300 shrink-0" />
               <p className="text-xs font-medium text-zinc-900 dark:text-zinc-100">You are missing 1 requirement from Pre-Deployment (Endorsement Letter is pending).</p>
             </div>

             <div className="space-y-0 text-sm">
               {reqs.map((req, i) => (
                 <div key={i} className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 border-b border-zinc-100 dark:border-zinc-800/50 last:border-0 hover:bg-zinc-50 dark:bg-zinc-900 transition-colors gap-4">
                   <div className="flex items-center gap-4">
                     {req.status === 'Approved' ? (
                       <CheckCircle size={20} className="text-zinc-900 dark:text-zinc-100 shrink-0" />
                     ) : req.status === 'Locked' ? (
                       <Circle size={20} className="text-zinc-300 shrink-0" />
                     ) : req.status === 'Missing' ? (
                       <AlertCircle size={20} className="text-black dark:text-zinc-950 shrink-0" />
                     ) : (
                       <Circle size={20} className="text-zinc-600 dark:text-zinc-400 shrink-0" />
                     )}
                     
                     <div className="flex flex-col">
                       <span className="font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                         <req.icon size={14} className="text-zinc-400 dark:text-zinc-500" />
                         {req.title}
                       </span>
                       <span className="text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-wide mt-0.5">{req.type}</span>
                     </div>
                   </div>
                   
                   <div className="flex items-center gap-6 w-full sm:w-auto ml-10 sm:ml-0">
                     <div className="hidden sm:block w-32">
                       <div className="h-1.5 w-full bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden">
                          <div className={`h-full ${req.status === 'Missing' ? 'bg-black dark:bg-white' : 'bg-black dark:bg-white'} transition-all`} style={{ width: `${req.percent}%` }}></div>
                       </div>
                     </div>
                     <Badge 
                       variant={
                         req.status === 'Approved' ? 'success' : 
                         req.status === 'Missing' ? 'error' : 
                         req.status === 'Locked' ? 'neutral' : 'warning'
                       }
                     >
                       {req.status}
                     </Badge>
                   </div>
                 </div>
               ))}
             </div>
           </Card>
        </div>
        
        <div className="lg:col-span-1">
          <Card title="Compliance Breakdown" className="sticky top-[104px]">
             <div className="space-y-6">
                <div>
                   <div className="flex justify-between items-center mb-2">
                     <span className="text-xs font-bold text-zinc-900 dark:text-zinc-100">Pre-Deployment</span>
                     <span className="text-[10px] font-bold text-zinc-500 dark:text-zinc-400">2/3 Done</span>
                   </div>
                   <div className="h-2 w-full bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden">
                      <div className="h-full bg-zinc-900 dark:bg-zinc-100 w-[66%]"></div>
                   </div>
                </div>
                <div>
                   <div className="flex justify-between items-center mb-2">
                     <span className="text-xs font-bold text-zinc-900 dark:text-zinc-100">During Practicum</span>
                     <span className="text-[10px] font-bold text-zinc-500 dark:text-zinc-400">0/2 Done</span>
                   </div>
                   <div className="h-2 w-full bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden">
                      <div className="h-full bg-zinc-400 w-[15%]"></div>
                   </div>
                </div>
                <div>
                   <div className="flex justify-between items-center mb-2">
                     <span className="text-xs font-bold text-zinc-900 dark:text-zinc-100">Post-Deployment</span>
                     <span className="text-[10px] font-bold text-zinc-500 dark:text-zinc-400">0/1 Done</span>
                   </div>
                   <div className="h-2 w-full bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden">
                      <div className="h-full bg-zinc-200 w-[0%]"></div>
                   </div>
                </div>
             </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
