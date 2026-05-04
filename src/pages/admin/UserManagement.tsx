import React from 'react';
import { Card } from '@/src/components/ui/Card';
import { Badge } from '@/src/components/ui/Badge';
import { Button } from '@/src/components/ui/Button';
import { 
  GraduationCap, 
  Search, 
  Filter, 
  MoreHorizontal, 
  Mail, 
  UserPlus,
  ShieldCheck,
  Ban,
  ChevronRight
} from 'lucide-react';
import { cn } from '@/src/lib/utils';

export const UserManagement: React.FC = () => {
  const users = [
    { id: '1', name: 'Alice Brown', role: 'Student', email: 'alice.b@edu.ph', status: 'Active', dept: 'BSCS' },
    { id: '2', name: 'Dr. Sarah Johnson', role: 'Adviser', email: 's.johnson@edu.ph', status: 'Active', dept: 'BSIT' },
    { id: '3', name: 'Charlie Davis', role: 'Student', email: 'c.davis@edu.ph', status: 'Active', dept: 'BSCS' },
    { id: '4', name: 'Bob White', role: 'Student', email: 'b.white@edu.ph', status: 'Suspended', dept: 'BSIT' },
    { id: '5', name: 'Prof. Mike Ross', role: 'Adviser', email: 'm.ross@edu.ph', status: 'Active', dept: 'BSCS' },
  ];

  return (
    <div className="space-y-8 pb-12">
      <Card 
        title="Directory & Access Management" 
        className="overflow-hidden"
        action={
          <div className="flex flex-col xs:flex-row gap-2 w-full sm:w-auto">
            <div className="relative flex-1 sm:flex-none">
               <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400 dark:text-zinc-500" />
               <input className="bg-zinc-100/50 border-zinc-200 dark:border-zinc-800 rounded-lg p-2 pl-9 text-[10px] font-bold uppercase outline-none focus:bg-white dark:bg-zinc-950 transition-all w-full sm:w-48" placeholder="Search system..." />
            </div>
            <Button size="sm" icon={<UserPlus size={14} />} className="whitespace-nowrap">Add User</Button>
          </div>
        }
      >
        <div className="overflow-x-auto -mx-6">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-zinc-50 dark:bg-zinc-900 border-y border-zinc-100 dark:border-zinc-800/50">
                <th className="px-6 py-3 text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-wide">Identity</th>
                <th className="px-6 py-3 text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-wide">Role/Dept</th>
                <th className="px-6 py-3 text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-wide">Status</th>
                <th className="px-6 py-3 text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-wide text-right">Security Control</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-50">
              {users.map((u) => (
                <tr key={u.id} className="hover:bg-zinc-50/50 dark:bg-zinc-800/50 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center font-bold text-xs text-zinc-400 dark:text-zinc-500 border border-zinc-200 dark:border-zinc-800 group-hover:bg-zinc-900 dark:bg-zinc-100 group-hover:text-white dark:text-zinc-950 transition-all">
                        {u.name[0]}
                      </div>
                      <div className="flex flex-col">
                        <span className="text-sm font-bold text-zinc-900 dark:text-zinc-100">{u.name}</span>
                        <span className="text-[10px] font-medium text-zinc-400 dark:text-zinc-500">{u.email}</span>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="text-[11px] font-bold text-zinc-700 dark:text-zinc-300">{u.role}</span>
                      <span className="text-[10px] font-bold text-zinc-300 uppercase">{u.dept}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <Badge variant={u.status === 'Active' ? 'success' : 'error'}>{u.status}</Badge>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                       <Button size="sm" variant="outline" className="p-2 border-transparent hover:bg-zinc-100 dark:bg-zinc-800"><Mail size={14} /></Button>
                       <Button size="sm" variant="outline" className="p-2 border-transparent hover:bg-zinc-100 dark:bg-zinc-800"><ShieldCheck size={14} /></Button>
                       <Button size="sm" variant="danger" className="p-2 border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:border-zinc-700"><Ban size={14} /></Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
         <Card title="Quick Filters">
            <div className="flex flex-wrap gap-2">
               {['Students Only', 'Faculty Only', 'Inactive Users', 'Pending Approval', 'Overloaded Advisers'].map((tag, i) => (
                 <button key={i} className="px-3 py-2 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800/50 text-[10px] font-bold uppercase tracking-wide text-zinc-500 dark:text-zinc-400 hover:bg-zinc-900 dark:bg-zinc-100 hover:text-white dark:text-zinc-950 transition-all">{tag}</button>
               ))}
            </div>
         </Card>
      </div>
    </div>
  );
};
