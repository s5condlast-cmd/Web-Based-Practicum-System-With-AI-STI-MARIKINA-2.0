import React from 'react';
import { StatCard } from '@/src/components/ui/StatCard';
import { Card } from '@/src/components/ui/Card';
import { Button } from '@/src/components/ui/Button';
import { Badge } from '@/src/components/ui/Badge';
import { 
  GraduationCap, 
  FileText, 
  TrendingUp, 
  UserPlus, 
  ChevronRight, 
  ShieldCheck, 
  History,
  Activity,
  Building
} from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '@/src/lib/utils';

export const AdminDashboard: React.FC = () => {
  return (
    <div className="space-y-8 pb-12">
      {/* Hero Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard label="Total Students" value="142" icon={<GraduationCap size={18} />} trend="↑ 12%" />
        <StatCard label="Active Advisers" value="12" icon={<GraduationCap size={18} />} />
        <StatCard label="Pending Docs" value="38" icon={<FileText size={18} />} trend="↓ 5%" />
        <StatCard label="Completion" value="87%" icon={<TrendingUp size={18} />} trend="↑ 2.1%" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* System Pulse */}
        <Card 
          title="System Pulse" 
          className="lg:col-span-2"
          action={<Button variant="outline" size="sm" icon={<Activity size={12} />}>Live Analytics</Button>}
        >
          <div className="h-[240px] flex items-end justify-between gap-1 sm:gap-2 p-1 bg-zinc-50/50 dark:bg-zinc-800/50 rounded-lg">
            {[40, 70, 45, 90, 65, 80, 50, 85, 30, 75, 95, 60, 40, 70, 45, 90, 65, 80, 50, 85, 30, 75, 95, 60].map((h, i) => (
              <motion.div 
                key={i}
                initial={{ height: 0 }}
                animate={{ height: `${h}%` }}
                className={cn(
                  "flex-1 rounded-t-sm transition-colors duration-500",
                  i % 2 === 0 ? "block" : "hidden sm:block", // Show fewer bars on mobile
                  h > 80 ? "bg-zinc-900 dark:bg-zinc-100" : h > 50 ? "bg-zinc-400" : "bg-zinc-200"
                )}
              />
            ))}
          </div>
          <div className="flex justify-between mt-4 text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-wide px-1">
            <span>Period Start</span>
            <span>Current Realtime Cycle</span>
            <span>Forecast</span>
          </div>
        </Card>

        {/* Quick Actions & Security */}
        <div className="space-y-8">
          <Card title="Management">
            <div className="flex flex-col gap-2">
              {[
                { label: 'Register New Student', icon: UserPlus },
                { label: 'Generate Compliance Report', icon: FileText },
                { label: 'Audit System Logs', icon: ShieldCheck },
              ].map((action, i) => (
                <button 
                  key={i}
                  className="w-full flex items-center justify-between p-3.5 hover:bg-zinc-50 dark:bg-zinc-900 rounded-xl transition-all group border border-transparent hover:border-zinc-200 dark:border-zinc-800"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-zinc-100 dark:bg-zinc-800 rounded-lg group-hover:bg-zinc-200 transition-colors">
                      <action.icon size={16} className="text-zinc-600 dark:text-zinc-400" />
                    </div>
                    <span className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">{action.label}</span>
                  </div>
                  <ChevronRight size={14} className="text-zinc-300 group-hover:text-zinc-900 dark:text-zinc-100 transition-colors" />
                </button>
              ))}
            </div>
          </Card>

          <Card title="Recent Activity">
            <div className="space-y-4">
              {[
                { msg: 'Auth token refreshed: student_42', time: '10m ago', icon: ShieldCheck, color: 'text-zinc-900 dark:text-zinc-100' },
                { msg: 'New policy: adviser_roles_v2', time: '1h ago', icon: Activity, color: 'text-zinc-900 dark:text-zinc-100' },
                { msg: 'Cloud backup synchronized', time: '3h ago', icon: History, color: 'text-zinc-400 dark:text-zinc-500' },
              ].map((log, i) => (
                <div key={i} className="flex gap-4 items-start">
                  <div className={cn("mt-1 shrink-0", log.color)}>
                    <log.icon size={14} />
                  </div>
                  <div className="flex flex-col border-b border-zinc-50 pb-3 last:border-0 w-full">
                    <span className="text-xs font-medium text-zinc-700 dark:text-zinc-300 leading-tight">{log.msg}</span>
                    <span className="text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase mt-1">{log.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
