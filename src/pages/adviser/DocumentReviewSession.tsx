import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card } from '@/src/components/ui/Card';
import { Badge } from '@/src/components/ui/Badge';
import { Button } from '@/src/components/ui/Button';
import { Input } from '@/src/components/ui/Input';
import { 
  FileText, 
  Send, 
  Sparkles, 
  Mic,
  MicOff,
  History,
  CheckCircle2,
  RefreshCw,
  User,
  Clock,
  Calendar,
  X,
  MessageSquare,
  AlertTriangle
} from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { motion } from 'motion/react';

export const DocumentReviewSession: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [isRecording, setIsRecording] = useState(false);
  const [isImproving, setIsImproving] = useState(false);
  const [content, setContent] = useState('');
  const [summaries, setSummaries] = useState<{a: string, b: string} | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  // Mock Student Data
  const student = {
    name: 'Alice Brown',
    course: 'BSCS',
    hours: 240,
    required: 300,
    company: 'Tech Solutions Inc.',
    submissionId: 'DOC-9021',
    docType: 'Journal #4'
  };

  const handleRecord = () => {
    if (isRecording) {
      setIsRecording(false);
      setIsGenerating(true);
      // Simulate AI generating feedback
      setTimeout(() => {
        setSummaries({
          a: "AI FEEDBACK A: The journal entry lacks specific details on the technical implementation of the database optimization. Please revise and include the queries you've used.",
          b: "AI FEEDBACK B: Good start, but you need to elaborate more on the impact of eager loading on system performance. Quantify the improvements."
        });
        setIsGenerating(false);
      }, 2000);
    } else {
      setIsRecording(true);
      setSummaries(null);
    }
  };

  const handleImprove = () => {
    setIsGenerating(true);
    setIsImproving(true);
    setTimeout(() => {
      setSummaries({
        a: "REFINED FEEDBACK A: This entry provides a general overview but falls short on technical specifics. To meet the 500-word requirement with adequate technical depth, please revise this entry to include the exact SQL queries refactored and the metrics showing the latency reduction.",
        b: "REFINED FEEDBACK B: While the progress is noted, the reflection lacks measurable outcomes. Please expand on the specific bottlenecks addressed and how the jsPDF integration solves the administrative workflow issues."
      });
      setIsGenerating(false);
      setIsImproving(false);
    }, 1500);
  };

  const selectSummary = (version: 'a' | 'b') => {
    if (summaries) {
      const selected = version === 'a' ? summaries.a : summaries.b;
      setContent(prev => prev + (prev ? '\n\n' : '') + selected);
      setSummaries(null);
    }
  };

  return (
    <div className="space-y-8 pb-12">
      <div className="flex items-center justify-between">
         <h1 className="text-2xl font-semibold text-black dark:text-zinc-950 uppercase tracking-tight">Review Session: {student.docType}</h1>
         <div className="flex gap-2">
            <Button variant="outline" onClick={() => navigate(-1)} className="border border-zinc-200/80 dark:border-zinc-800/80 font-semibold uppercase tracking-wide text-[10px]">Back to list</Button>
         </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left: Document Viewer (4 columns) */}
        <div className="lg:col-span-4 space-y-6">
           <Card className="h-full min-h-[600px] flex flex-col pt-0 px-0 pb-0 overflow-hidden bg-zinc-50 dark:bg-zinc-900 border border-dashed border-zinc-300 dark:border-zinc-700">
               <div className="p-4 border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 flex justify-between items-center">
                  <div className="flex items-center gap-2 text-zinc-500 dark:text-zinc-400">
                     <FileText size={16} />
                     <span className="text-xs font-bold uppercase tracking-wide">{student.docType}</span>
                  </div>
                  <Badge variant="outline" className="text-[10px] font-semibold uppercase border-black dark:border-white text-black dark:text-zinc-950">
                    .PDF
                  </Badge>
               </div>
               <div className="flex-1 p-8 flex items-center justify-center relative">
                  {/* Fake PDF Content */}
                  <div className="w-full h-full bg-white dark:bg-zinc-950 shadow-sm border border-zinc-200 dark:border-zinc-800 p-6 space-y-4 rounded-sm overflow-y-auto absolute top-0 left-0 bottom-0 right-0 m-6">
                     <div className="w-1/3 h-4 bg-zinc-200 rounded" />
                     <div className="w-1/4 h-2 bg-zinc-100 dark:bg-zinc-800 rounded mb-4" />
                     
                     <div className="space-y-2">
                       <div className="w-full h-2 bg-zinc-100 dark:bg-zinc-800 rounded" />
                       <div className="w-full h-2 bg-zinc-100 dark:bg-zinc-800 rounded" />
                       <div className="w-5/6 h-2 bg-zinc-100 dark:bg-zinc-800 rounded" />
                       <div className="w-full h-2 bg-zinc-100 dark:bg-zinc-800 rounded" />
                       <div className="w-4/5 h-2 bg-zinc-100 dark:bg-zinc-800 rounded" />
                     </div>
                     <div className="space-y-2 pt-4">
                       <div className="w-full h-2 bg-zinc-100 dark:bg-zinc-800 rounded" />
                       <div className="w-4/6 h-2 bg-zinc-100 dark:bg-zinc-800 rounded" />
                       <div className="w-full h-2 bg-zinc-100 dark:bg-zinc-800 rounded" />
                       <div className="w-5/6 h-2 bg-zinc-100 dark:bg-zinc-800 rounded" />
                     </div>
                  </div>
               </div>
           </Card>
        </div>

        {/* Middle: Feedback Generator (5 columns) */}
        <div className="lg:col-span-5 space-y-6 flex flex-col">
           <Card 
            id="feedback-editor"
            title="Feedback Generator"
            className="flex-1 flex flex-col"
           >
               <div className="space-y-6 flex-1 flex flex-col">
                  <div className="flex flex-col gap-6">
                     <div className="flex flex-col gap-4 bg-zinc-50 dark:bg-zinc-900 p-6 border border-zinc-200/80 dark:border-zinc-800/80 rounded-xl">
                        <div className="flex items-center gap-3 text-black dark:text-zinc-950">
                          <div className={cn(
                            "w-12 h-12 rounded-xl flex items-center justify-center border border-zinc-200/80 dark:border-zinc-800/80",
                            isRecording ? "bg-black dark:bg-white text-white dark:text-zinc-950 animate-pulse border-black dark:border-white" : "bg-white dark:bg-zinc-950 text-black dark:text-zinc-950"
                          )}>
                            {isRecording ? <MicOff size={24} /> : <Mic size={24} />}
                          </div>
                          <div>
                             <p className="text-[10px] font-semibold uppercase tracking-wide text-zinc-400 dark:text-zinc-500">Feedback Hub</p>
                             <p className="text-sm font-semibold uppercase tracking-tight">Dictate Feedback</p>
                          </div>
                        </div>
                        
                        <div className="flex gap-3">
                          <Button 
                            variant={isRecording ? "default" : "outline"}
                            className={cn(
                              "px-6 py-6 border rounded-xl font-semibold uppercase tracking-wide text-[10px] flex-1",
                              isRecording ? "bg-black dark:bg-white hover:bg-black dark:bg-white text-white dark:text-zinc-950 border-black dark:border-white" : "border-black dark:border-white text-black dark:text-zinc-950 hover:bg-zinc-100 dark:bg-zinc-800"
                            )}
                            onClick={handleRecord}
                            disabled={isGenerating}
                          >
                            {isRecording ? "Stop Dictation" : "Start"}
                          </Button>
                          <Button 
                            id="btn-ai-improve"
                            variant="outline" 
                            className="border border-zinc-200/80 dark:border-zinc-800/80 px-6 py-6 rounded-xl font-semibold uppercase tracking-wide text-[10px] flex-1 text-black dark:text-zinc-950 hover:bg-black dark:bg-white hover:text-white dark:text-zinc-950"
                            icon={<Sparkles size={16} className={isImproving ? "animate-spin" : ""} />}
                            onClick={handleImprove}
                            disabled={!content || isImproving || isGenerating}
                          >
                            {isImproving ? 'Refining...' : 'Generative Fix'}
                          </Button>
                        </div>
                     </div>

                     {isGenerating && (
                       <div className="p-8 border border-dashed border-zinc-200 dark:border-zinc-800 rounded-xl flex flex-col items-center justify-center gap-4 bg-zinc-50/50 dark:bg-zinc-800/50">
                         <RefreshCw className="animate-spin text-black dark:text-zinc-950" size={24} />
                         <span className="text-[10px] font-semibold uppercase tracking-wide text-zinc-400 dark:text-zinc-500">AI HUB Processing...</span>
                       </div>
                     )}

                     {summaries && !isGenerating && (
                       <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4">
                         <div className="flex items-center gap-2 px-2">
                           <Sparkles size={14} className="text-black dark:text-zinc-950" />
                           <span className="text-[10px] font-semibold uppercase tracking-wide text-black dark:text-zinc-950">Select an AI variation</span>
                         </div>
                         <div className="grid grid-cols-1 gap-4">
                           <div 
                             onClick={() => selectSummary('a')}
                             className="p-5 bg-white dark:bg-zinc-950 border border-zinc-200/80 dark:border-zinc-800/80 rounded-xl hover:border-black dark:border-white cursor-pointer transition-all group active:scale-[0.98]"
                           >
                             <div className="flex justify-between items-start mb-2">
                                <p className="text-[10px] font-semibold uppercase text-zinc-400 dark:text-zinc-500 group-hover:text-black dark:text-zinc-950 transition-colors">Option A</p>
                                <div className="w-4 h-4 rounded-full border border-zinc-200/80 dark:border-zinc-800/80 group-hover:border-black dark:border-white flex items-center justify-center">
                                   <div className="w-2 h-2 bg-black dark:bg-white rounded-full scale-0 group-hover:scale-100 transition-transform" />
                                </div>
                             </div>
                             <p className="text-[11px] font-medium leading-relaxed text-zinc-600 dark:text-zinc-400 group-hover:text-black dark:text-zinc-950">{summaries.a}</p>
                           </div>
                           <div 
                             onClick={() => selectSummary('b')}
                             className="p-5 bg-white dark:bg-zinc-950 border border-zinc-200/80 dark:border-zinc-800/80 rounded-xl hover:border-black dark:border-white cursor-pointer transition-all group active:scale-[0.98]"
                           >
                             <div className="flex justify-between items-start mb-2">
                                <p className="text-[10px] font-semibold uppercase text-zinc-400 dark:text-zinc-500 group-hover:text-black dark:text-zinc-950 transition-colors">Option B</p>
                                <div className="w-4 h-4 rounded-full border border-zinc-200/80 dark:border-zinc-800/80 group-hover:border-black dark:border-white flex items-center justify-center">
                                   <div className="w-2 h-2 bg-black dark:bg-white rounded-full scale-0 group-hover:scale-100 transition-transform" />
                                </div>
                             </div>
                             <p className="text-[11px] font-medium leading-relaxed text-zinc-600 dark:text-zinc-400 group-hover:text-black dark:text-zinc-950">{summaries.b}</p>
                           </div>
                         </div>
                       </div>
                     )}

                     <div className="flex-1 flex flex-col min-h-[250px]">
                        <Input 
                          label="Official Feedback" 
                          as="textarea" 
                          value={content}
                          onChange={(e) => setContent(e.target.value)}
                          placeholder="Your recorded feedback will appear here for final adjustments before sending to the student..." 
                          className="flex-1 min-h-[250px] text-sm font-medium leading-relaxed text-black dark:text-zinc-950 border border-zinc-200/80 dark:border-zinc-800/80 rounded-xl focus:ring-0 focus:border-black dark:border-white p-4" 
                        />
                     </div>
                  </div>
               </div>
           </Card>
        </div>

        {/* Right: Student Info & Actions (3 columns) */}
        <div className="lg:col-span-3 space-y-6">
           <Card title="Student Information" className="bg-black dark:bg-white text-white dark:text-zinc-950 border-black dark:border-white">
              <div className="flex flex-col items-center p-4 text-center border-b border-zinc-800 mb-4 pb-6">
                 <div className="w-20 h-20 rounded-full bg-zinc-800 flex items-center justify-center mb-4 border border-zinc-700">
                    <User size={32} className="text-zinc-400 dark:text-zinc-500" />
                 </div>
                 <h3 className="font-bold text-lg text-white dark:text-zinc-950 mb-1">{student.name}</h3>
                 <Badge variant="outline" className="border-zinc-700 text-zinc-300 bg-zinc-900 dark:bg-zinc-100">{student.course}</Badge>
              </div>
              
              <div className="space-y-4 px-2">
                 <div className="flex justify-between items-center text-xs">
                    <span className="text-zinc-500 dark:text-zinc-400 font-bold uppercase tracking-wider">Company</span>
                    <span className="text-white dark:text-zinc-950 font-medium">{student.company}</span>
                 </div>
                 <div className="flex justify-between items-center text-xs">
                    <span className="text-zinc-500 dark:text-zinc-400 font-bold uppercase tracking-wider">Sub ID</span>
                    <span className="text-white dark:text-zinc-950 font-medium">{student.submissionId}</span>
                 </div>
                 
                 <div className="pt-4 border-t border-zinc-800">
                    <div className="flex justify-between items-center mb-2">
                       <span className="text-xs text-zinc-500 dark:text-zinc-400 font-bold uppercase tracking-wider">Hours</span>
                       <span className="text-xs text-white dark:text-zinc-950 font-bold">{student.hours} / {student.required}</span>
                    </div>
                    <div className="w-full h-2 bg-zinc-800 rounded-full overflow-hidden">
                       <div className="h-full bg-white dark:bg-zinc-950 rounded-full" style={{ width: `${(student.hours / student.required) * 100}%` }} />
                    </div>
                 </div>
              </div>
           </Card>

           <Card title="Resolution">
              <div className="space-y-4">
                 <p className="text-[10px] text-zinc-500 dark:text-zinc-400 font-bold uppercase tracking-wide leading-relaxed">
                    Select an action to conclude this review. Feedback will be sent directly to the student.
                 </p>
                 
                 <div className="grid grid-cols-1 gap-3">
                    <Button 
                      variant="primary" 
                      className="w-full py-4 justify-between bg-zinc-900 dark:bg-zinc-100 hover:bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 font-semibold uppercase tracking-wide text-[10px]"
                      icon={<CheckCircle2 size={16} />}
                    >
                       Approve Document
                    </Button>
                    <Button 
                      variant="outline" 
                      className="w-full py-4 justify-between border border-zinc-700 text-zinc-800 hover:bg-zinc-100 dark:bg-zinc-800 font-semibold uppercase tracking-wide text-[10px]"
                      icon={<AlertTriangle size={16} />}
                    >
                       Request Revision
                    </Button>
                    <Button 
                      variant="outline" 
                      className="w-full py-4 justify-between border border-zinc-200/80 dark:border-zinc-800/80 text-black dark:text-zinc-950 hover:bg-zinc-100 dark:bg-zinc-800 font-semibold uppercase tracking-wide text-[10px]"
                      icon={<X size={16} />}
                    >
                       Reject
                    </Button>
                 </div>
              </div>
           </Card>
        </div>

      </div>
    </div>
  );
};
