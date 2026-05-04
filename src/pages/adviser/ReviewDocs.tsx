import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '@/src/components/ui/Card';
import { Badge } from '@/src/components/ui/Badge';
import { Button } from '@/src/components/ui/Button';
import { 
  FileSearch, 
  Check, 
  X, 
  User, 
  Calendar, 
  Clock,
  ExternalLink,
  MessageSquare
} from 'lucide-react';
import { cn } from '@/src/lib/utils';

export const ReviewDocs: React.FC = () => {
  const pendingDocs = [
    { id: '1', student: 'Alice Brown', type: 'Journal #4', time: '2 hours ago', course: 'BSCS', urgency: 'high' },
    { id: '2', student: 'Charlie Davis', type: 'DTR Week 8', time: '5 hours ago', course: 'BSIT', urgency: 'medium' },
    { id: '3', student: 'Eva Green', type: 'MOA Revised', time: '1 day ago', course: 'BSCS', urgency: 'low' },
    { id: '4', student: 'John Smith', type: 'Attendance Report', time: '2 days ago', course: 'BSIT', urgency: 'low' },
  ];

  const navigate = useNavigate();

  return (
    <div className="space-y-8 pb-12">
      <Card 
        title="Pending Documents for Review" 
        className="w-full"
        action={<div className="flex items-center gap-2">
           <span className="text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-wide mr-2">{pendingDocs.length} Requests</span>
           <Button size="sm" variant="outline">Batch Approve</Button>
        </div>}
      >
        <div className="overflow-x-auto -mx-6">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-zinc-50 dark:bg-zinc-900 border-y border-zinc-100 dark:border-zinc-800/50">
                <th className="px-6 py-3 text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-wide">Student</th>
                <th className="px-6 py-3 text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-wide">Submission Details</th>
                <th className="px-6 py-3 text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-wide">Status/Urgency</th>
                <th className="px-6 py-3 text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-wide text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-50">
              {pendingDocs.map((doc) => (
                <tr key={doc.id} className="hover:bg-zinc-50/50 dark:bg-zinc-800/50 transition-colors group">
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center border border-zinc-200 dark:border-zinc-800 group-hover:bg-white dark:bg-zinc-950 transition-colors">
                        <User size={16} className="text-zinc-600 dark:text-zinc-400" />
                      </div>
                      <div className="flex flex-col">
                        <span className="text-sm font-bold text-zinc-900 dark:text-zinc-100 tracking-tight">{doc.student}</span>
                        <span className="text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-wide">{doc.course}</span>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex flex-col">
                      <div className="flex items-center gap-2 text-zinc-900 dark:text-zinc-100 mb-1">
                        <span className="text-sm font-semibold">{doc.type}</span>
                        <button className="text-zinc-300 hover:text-zinc-900 dark:text-zinc-100 transition-colors">
                           <ExternalLink size={12} />
                        </button>
                      </div>
                      <div className="flex items-center gap-3 text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-wide">
                         <div className="flex items-center gap-1">
                            <Clock size={10} />
                            {doc.time}
                         </div>
                         <div className="flex items-center gap-1">
                            <Calendar size={10} />
                            Oct 28
                         </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <Badge variant={doc.urgency === 'high' ? 'error' : doc.urgency === 'medium' ? 'warning' : 'neutral'}>
                       {doc.urgency.toUpperCase()}
                    </Badge>
                  </td>
                  <td className="px-6 py-5 text-right">
                    <div className="flex items-center justify-end gap-2">
                       <Button size="sm" variant="outline" onClick={() => navigate(`/adviser/review/${doc.id}`)} className="p-2 border-zinc-300 dark:border-zinc-700 group-hover:border-zinc-900 shadow-none"><MessageSquare size={14} /></Button>
                       <Button size="sm" variant="danger" icon={<X size={14} />}>Reject</Button>
                       <Button size="sm" variant="primary" icon={<Check size={14} />}>Approve</Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
         <Card title="Quick Review Tips">
            <ul className="space-y-3">
               {[
                 'Verify company stamp on all DTR documents.',
                 'Journal entries must reference specific tech stack used.',
                 'Cross-reference MOA dates with first DTR log entry.',
                 'Reject documents with blurred signatures.'
               ].map((tip, i) => (
                 <li key={i} className="flex gap-3 text-xs font-medium text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    <div className="w-1.5 h-1.5 rounded-full bg-zinc-900 dark:bg-zinc-100 mt-1.5 shrink-0" />
                    {tip}
                 </li>
               ))}
            </ul>
         </Card>
         <Card title="Feedback Templates">
            <div className="flex flex-wrap gap-2">
               {['Signature Missing', 'Insufficient Detail', 'Wrong Format', 'Incorrect Dates'].map((tmpl, i) => (
                 <button key={i} className="px-3 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 text-[10px] font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 hover:border-zinc-900 hover:text-zinc-900 dark:text-zinc-100 transition-all">
                   {tmpl}
                 </button>
               ))}
            </div>
         </Card>
      </div>
    </div>
  );
};
