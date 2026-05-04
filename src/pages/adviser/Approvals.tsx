import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '@/src/components/ui/Card';
import { Badge } from '@/src/components/ui/Badge';
import { Button } from '@/src/components/ui/Button';
import { 
  CheckCircle2, 
  User, 
  Calendar, 
  Clock,
  ExternalLink,
  MessageSquare
} from 'lucide-react';

export const Approvals: React.FC = () => {
  const approvedDocs = [
    { id: '101', student: 'Alice Brown', type: 'MOA Document', time: '1 day ago', course: 'BSCS' },
    { id: '102', student: 'Charlie Davis', type: 'Resume', time: '3 days ago', course: 'BSIT' },
    { id: '103', student: 'Eva Green', type: 'Endorsement Letter', time: '1 week ago', course: 'BSCS' },
    { id: '104', student: 'John Smith', type: 'DTR Week 1-4', time: '2 weeks ago', course: 'BSIT' },
  ];

  const navigate = useNavigate();

  return (
    <div className="space-y-8 pb-12">
      <Card 
        title="Approved Documents" 
        className="w-full"
        action={<div className="flex items-center gap-2">
           <span className="text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-wide mr-2">{approvedDocs.length} Records</span>
        </div>}
      >
        <div className="overflow-x-auto -mx-6">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-zinc-50 dark:bg-zinc-900 border-y border-zinc-100 dark:border-zinc-800/50">
                <th className="px-6 py-3 text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-wide">Student</th>
                <th className="px-6 py-3 text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-wide">Submission Details</th>
                <th className="px-6 py-3 text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-wide">Status</th>
                <th className="px-6 py-3 text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-wide text-right">Review Session</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-50">
              {approvedDocs.map((doc) => (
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
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <Badge variant="outline" className="border-zinc-300 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100 bg-zinc-100 dark:bg-zinc-800">
                       <CheckCircle2 size={12} className="mr-1" />
                       APPROVED
                    </Badge>
                  </td>
                  <td className="px-6 py-5 text-right">
                    <Button size="sm" variant="outline" onClick={() => navigate(`/adviser/review/${doc.id}`)} className="border-black dark:border-white text-black dark:text-zinc-950 hover:bg-black dark:bg-white hover:text-white dark:text-zinc-950 uppercase font-semibold text-[10px] tracking-wide">
                       View Review
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};
