import React from 'react';
import { Card } from '@/src/components/ui/Card';
import { Badge } from '@/src/components/ui/Badge';
import { Button } from '@/src/components/ui/Button';
import { Input } from '@/src/components/ui/Input';
import { 
  User as UserIcon, 
  Mail as MailIcon, 
  Phone as PhoneIcon, 
  MapPin as MapPinIcon, 
  Shield as ShieldIcon, 
  Camera as CameraIcon,
  Save as SaveIcon,
  Lock as LockIcon,
  Building as BuildingIcon
} from 'lucide-react';
import { User as UserType } from '@/src/types';

interface ProfileProps {
  user: UserType | null;
}

export const Profile: React.FC<ProfileProps> = ({ user }) => {
  return (
    <div className="space-y-8 pb-12">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Profile Card */}
        <div className="space-y-6">
          <Card className="text-center p-8">
            <div className="relative inline-block mb-3">
              <div className="w-32 h-32 rounded-full bg-zinc-100 dark:bg-zinc-800 border-4 border-white shadow-xl flex items-center justify-center text-zinc-300">
                <UserIcon size={64} strokeWidth={1} />
              </div>
              <button className="absolute bottom-1 right-1 p-2 bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 rounded-full border border-white shadow-lg hover:scale-110 transition-transform">
                <CameraIcon size={16} />
              </button>
            </div>
            <h3 className="text-xl font-bold text-zinc-900 dark:text-zinc-100">{user?.name}</h3>
            <p className="text-xs font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-wide mt-1">{user?.role} PORTAL ACCESS</p>
            
            <div className="mt-8 pt-8 border-t border-zinc-50 space-y-4">
              <div className="flex items-center justify-between text-xs">
                <span className="text-zinc-400 dark:text-zinc-500 font-bold uppercase tracking-tight">Account Status</span>
                <Badge variant="success">verified</Badge>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-zinc-400 dark:text-zinc-500 font-bold uppercase tracking-tight">Last Activity</span>
                <span className="text-zinc-900 dark:text-zinc-100 font-semibold">2 mins ago</span>
              </div>
            </div>
          </Card>

          <Card title="Security Settings">
             <div className="space-y-3">
                <Button variant="outline" className="w-full justify-start text-[11px]" icon={<LockIcon size={14} />}>Reset Password</Button>
                <Button variant="outline" className="w-full justify-start text-[11px]" icon={<ShieldIcon size={14} />}>2-Factor Auth</Button>
             </div>
          </Card>
        </div>

        {/* Info Form */}
        <div className="lg:col-span-2 space-y-8">
          <Card title="Personal Information" action={<Button size="sm" icon={<SaveIcon size={14} />}>Save Changes</Button>}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
               <Input label="Full Legal Name" defaultValue={user?.role === 'student' ? 'John Dwayne B. Guaniso' : user?.name} />
               <Input label="Email Address" type="email" defaultValue={user?.email} />
               <Input label="Contact Number" placeholder="+63 9XX XXX XXXX" />
               <Input label="Department/Major" defaultValue={user?.department || 'College of Computer Studies'} />
               
               <div className="md:col-span-2">
                 <Input label="Current Address" icon={<MapPinIcon size={14} />} placeholder="123 Academic St. University Town" />
               </div>
            </div>
          </Card>

          {user?.role === 'student' && (
            <Card title="Practicum Details">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                 <div className="space-y-1">
                    <span className="text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-wide block">Host Company</span>
                    <div className="flex items-center gap-2">
                       <BuildingIcon size={16} className="text-zinc-900 dark:text-zinc-100" />
                       <span className="text-sm font-bold">TechCorp Solutions</span>
                    </div>
                 </div>
                 <div className="space-y-1">
                    <span className="text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-wide block">Total Target</span>
                    <span className="text-sm font-bold text-zinc-900 dark:text-zinc-100">400 Hours</span>
                 </div>
                 <div className="space-y-1">
                    <span className="text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-wide block">Cycle Code</span>
                    <Badge variant="outline">2024-C2-REG</Badge>
                 </div>
              </div>
            </Card>
          )}

          {user?.role === 'adviser' && (
            <Card title="Advisory Overview">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                 <div className="space-y-1">
                    <span className="text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-wide block">Assigned Sections</span>
                    <div className="flex items-center gap-2">
                       <span className="text-sm font-bold text-zinc-900 dark:text-zinc-100">IT401, IT402, CS401</span>
                    </div>
                 </div>
                 <div className="space-y-1">
                    <span className="text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-wide block">Total Students</span>
                    <span className="text-sm font-bold text-zinc-900 dark:text-zinc-100">45 Active</span>
                 </div>
                 <div className="space-y-1">
                    <span className="text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-wide block">Primary Role</span>
                    <Badge variant="outline">Practicum Coordinator</Badge>
                 </div>
              </div>
            </Card>
          )}

          {user?.role === 'student' && (
            <Card title="Detailed Requirements Record">
              <div className="space-y-6">
                 {/* Resume */}
                 <div className="border border-zinc-100 dark:border-zinc-800/50 rounded-xl p-5 bg-white dark:bg-zinc-950 shadow-sm">
                    <div className="flex justify-between items-start mb-4">
                       <div>
                          <h4 className="font-bold text-sm text-zinc-900 dark:text-zinc-100 tracking-tight">Requirement 01: Comprehensive Resume</h4>
                          <p className="text-[10px] text-zinc-400 dark:text-zinc-500 font-bold uppercase mt-0.5">Primary Career Document</p>
                       </div>
                       <Badge variant="success" className="px-3 py-1">Verified & Approved</Badge>
                    </div>
                    <div className="grid grid-cols-2 gap-4 mb-4 text-[11px]">
                       <div className="space-y-1">
                          <p className="text-zinc-400 dark:text-zinc-500">File Reference</p>
                          <p className="font-medium text-zinc-900 dark:text-zinc-100 truncate">GUANISO_RESUME_V3_FINAL.pdf</p>
                       </div>
                       <div className="space-y-1 text-right">
                          <p className="text-zinc-400 dark:text-zinc-500">Timestamp</p>
                          <p className="font-medium text-zinc-900 dark:text-zinc-100 text-[10px]">OCT 15, 2024 • 10:24 AM</p>
                       </div>
                    </div>
                    <div className="bg-zinc-100/30 p-3 rounded-lg border border-zinc-200/50 text-[11px] text-zinc-900 dark:text-zinc-100 flex gap-3">
                       <ShieldIcon size={14} className="shrink-0 mt-0.5 text-zinc-900 dark:text-zinc-100" />
                       <div>
                          <p className="font-bold mb-1">Adviser Feedback:</p>
                          <p className="italic leading-relaxed">"Candidate demonstrates strong technical proficiency in Frontend Development. Portfolio links are verified and functional. Ready for deployment."</p>
                       </div>
                    </div>
                 </div>

                 {/* MOA */}
                 <div className="border border-zinc-100 dark:border-zinc-800/50 rounded-xl p-5 bg-white dark:bg-zinc-950 shadow-sm">
                    <div className="flex justify-between items-start mb-4">
                       <div>
                          <h4 className="font-bold text-sm text-zinc-900 dark:text-zinc-100 tracking-tight">Requirement 02: Memorandum of Agreement</h4>
                          <p className="text-[10px] text-zinc-400 dark:text-zinc-500 font-bold uppercase mt-0.5">Legal Partnership Document</p>
                       </div>
                       <Badge variant="success" className="px-3 py-1">Active Partnership</Badge>
                    </div>
                    <div className="space-y-3 mb-4">
                       <div className="flex justify-between text-[11px] py-1 border-b border-zinc-50">
                          <span className="text-zinc-500 dark:text-zinc-400">Industry Partner</span>
                          <span className="font-bold text-zinc-900 dark:text-zinc-100">TechCorp Solutions Inc.</span>
                       </div>
                       <div className="flex justify-between text-[11px] py-1 border-b border-zinc-50">
                          <span className="text-zinc-500 dark:text-zinc-400">Authorized Signatory</span>
                          <span className="font-medium text-zinc-900 dark:text-zinc-100">Engr. Sarah V. Mendez (CTO)</span>
                       </div>
                       <div className="flex justify-between text-[11px] py-1">
                          <span className="text-zinc-500 dark:text-zinc-400">MOA Validity</span>
                          <span className="font-bold text-zinc-900 dark:text-zinc-100">JAN 2024 — JAN 2026</span>
                       </div>
                    </div>
                    <p className="text-[10px] text-zinc-400 dark:text-zinc-500 leading-relaxed">
                       * This document establishes the legal framework for the internship. Any changes to the practicum duration must be documented via an addendum.
                    </p>
                 </div>

                 {/* Endorsement */}
                 <div className="border border-zinc-200 dark:border-zinc-800 rounded-xl p-5 bg-zinc-100/30 shadow-sm relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-1 px-3 bg-zinc-700 text-white dark:text-zinc-950 text-[10px] font-semibold uppercase tracking-wide">Action Required</div>
                    <div className="flex justify-between items-start mb-4">
                       <div>
                          <h4 className="font-bold text-sm text-black dark:text-zinc-950 tracking-tight">Requirement 03: Endorsement Letter</h4>
                          <p className="text-[10px] text-zinc-800/60 font-bold uppercase mt-0.5">Placement Approval Letter</p>
                       </div>
                       <Badge variant="warning" className="px-3 py-1 border-zinc-300 dark:border-zinc-700">Pending Receipt</Badge>
                    </div>
                    <div className="bg-white/80 p-4 rounded-lg border border-zinc-300 dark:border-zinc-700 space-y-3">
                       <p className="text-[11px] text-black dark:text-zinc-950 font-bold uppercase tracking-tight">Adviser's Comments:</p>
                       <ul className="text-[10px] text-zinc-900 dark:text-zinc-100 space-y-2 list-disc pl-4">
                          <li>Secure the printed Endorsement Letter from the Dean's Office</li>
                          <li>Obtain the <span className="font-bold underline text-black dark:text-zinc-950">Acceptance Signature</span> from TechCorp's HR Manager</li>
                          <li>Scan the fully-signed document as a single PAGE PDF</li>
                          <li>Upload via the 'Endorsement' portal for final verification</li>
                       </ul>
                    </div>
                 </div>

                 {/* DTR */}
                 <div className="border border-zinc-100 dark:border-zinc-800/50 rounded-xl p-5 bg-white dark:bg-zinc-950 shadow-sm">
                    <div className="flex justify-between items-start mb-4">
                       <div>
                          <h4 className="font-bold text-sm text-zinc-900 dark:text-zinc-100 tracking-tight">Requirement 04: Daily Time Record (DTR)</h4>
                          <p className="text-[10px] text-zinc-400 dark:text-zinc-500 font-bold uppercase mt-0.5">Monthly Attendance Logs</p>
                       </div>
                       <Badge variant="secondary" className="px-3 py-1">Incomplete</Badge>
                    </div>
                    <div className="space-y-4">
                       <div className="grid grid-cols-3 gap-2">
                          <div className="bg-zinc-50 dark:bg-zinc-900 p-2 rounded border border-zinc-100 dark:border-zinc-800/50 text-center">
                             <p className="text-[10px] text-zinc-400 dark:text-zinc-500 font-bold uppercase">Target</p>
                             <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">400h</p>
                          </div>
                          <div className="bg-zinc-50 dark:bg-zinc-900 p-2 rounded border border-zinc-100 dark:border-zinc-800/50 text-center">
                             <p className="text-[10px] text-zinc-400 dark:text-zinc-500 font-bold uppercase">Logged</p>
                             <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">0h</p>
                          </div>
                          <div className="bg-zinc-50 dark:bg-zinc-900 p-2 rounded border border-zinc-100 dark:border-zinc-800/50 text-center">
                             <p className="text-[10px] text-zinc-400 dark:text-zinc-500 font-bold uppercase">Rem.</p>
                             <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">400h</p>
                          </div>
                       </div>
                       <div className="space-y-2">
                          <p className="text-[11px] font-bold text-zinc-900 dark:text-zinc-100 uppercase tracking-tight">Adviser's Comments:</p>
                          <div className="text-[10px] text-zinc-500 dark:text-zinc-400 space-y-1.5 leading-relaxed bg-zinc-50/50 dark:bg-zinc-800/50 p-3 rounded-lg">
                             <p>• DTRs must be submitted every <span className="text-zinc-800 font-bold">1st Monday</span> of the following month.</p>
                             <p>• Each entry must include: <span className="italic text-zinc-600 dark:text-zinc-400">Company Logo, Time-In/Out, Signature of Supervisor.</span></p>
                             <p>• All breaks (1 hour lunch) must be excluded from the total daily hours.</p>
                             <p>• Overtime requires a separate 'Accomplishment Report' signed by the manager.</p>
                          </div>
                       </div>
                    </div>
                 </div>

                 {/* Journal */}
                 <div className="border border-zinc-100 dark:border-zinc-800/50 rounded-xl p-5 bg-white dark:bg-zinc-950 shadow-sm overflow-hidden">
                    <div className="flex justify-between items-start mb-4">
                       <div>
                          <h4 className="font-bold text-sm text-zinc-900 dark:text-zinc-100 tracking-tight">Requirement 05: Reflective Journals</h4>
                          <p className="text-[10px] text-zinc-400 dark:text-zinc-500 font-bold uppercase mt-0.5">Narrative Accomplishment Logs</p>
                       </div>
                       <Badge variant="outline" className="px-3 py-1">1 of 3 Verified</Badge>
                    </div>

                    <div className="space-y-4">
                       {/* Entry 1 */}
                       <div className="border border-zinc-100 dark:border-zinc-800/50 rounded-lg p-3 bg-zinc-50/30 dark:bg-zinc-900/30">
                          <div className="flex justify-between items-center mb-2">
                             <span className="font-bold text-[11px] text-zinc-900 dark:text-zinc-100">Journal 01: Initial Deployment</span>
                             <Badge variant="success" className="text-[10px] h-4">Verified</Badge>
                          </div>
                          <p className="text-[10px] text-zinc-500 dark:text-zinc-400 leading-relaxed mb-2">
                             Reflect on the onboarding process, workplace culture, and technical stack introduction.
                          </p>
                          <div className="bg-white dark:bg-zinc-950 p-2 rounded border border-zinc-100 dark:border-zinc-800/50 text-[10px] text-zinc-400 dark:text-zinc-500 flex justify-between">
                             <span>Word Count: 642 words</span>
                             <span>Score: 95/100</span>
                          </div>
                       </div>

                       {/* Entry 2 */}
                       <div className="border border-zinc-100 dark:border-zinc-800/50 rounded-lg p-3 bg-zinc-100/30 border-zinc-200 dark:border-zinc-800">
                          <div className="flex justify-between items-center mb-2">
                             <span className="font-bold text-[11px] text-black dark:text-zinc-950">Journal 02: Mid-Point Assessment</span>
                             <Badge variant="outline" className="text-[10px] h-4 bg-white dark:bg-zinc-950 border-zinc-300 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100">In Progress</Badge>
                          </div>
                          <p className="text-[10px] text-zinc-900/60 leading-relaxed mb-3">
                             Focus on technical project contributions, challenges overcome, and skill development.
                          </p>
                          <div className="flex gap-2">
                             <Button variant="outline" size="sm" className="h-7 text-[10px] px-2 bg-white dark:bg-zinc-950 border-zinc-300 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100">Edit Draft</Button>
                             <div className="flex-1 bg-zinc-100 dark:bg-zinc-800 h-1.5 rounded-full mt-2.5 overflow-hidden">
                                <div className="bg-zinc-800 h-full w-[45%]"></div>
                             </div>
                             <span className="text-[10px] font-bold text-zinc-900 dark:text-zinc-100 mt-1.5">45% Doc</span>
                          </div>
                       </div>

                       {/* Entry 3 */}
                       <div className="border border-dashed border-zinc-200 dark:border-zinc-800 rounded-lg p-3 opacity-60">
                          <div className="flex justify-between items-center">
                             <span className="font-bold text-[11px] text-zinc-400 dark:text-zinc-500">Journal 03: Final Synthesis</span>
                             <Badge variant="outline" className="text-[10px] h-4">Locked</Badge>
                          </div>
                          <p className="text-[10px] text-zinc-400 dark:text-zinc-500 mt-2 italic">
                             Adviser's Comments: Journals must be submitted after reaching 300 practicum hours.
                          </p>
                       </div>
                    </div>
                 </div>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};
