import React, { useState } from 'react';
import { Card } from '@/src/components/ui/Card';
import { Badge } from '@/src/components/ui/Badge';
import { Button } from '@/src/components/ui/Button';
import { Input } from '@/src/components/ui/Input';
import { 
  Send, 
  Sparkles, 
  Mic,
  MicOff,
  RefreshCw,
  MessageSquare,
  CheckCircle2,
  Clock,
  AlertCircle
} from 'lucide-react';
import { cn } from '@/src/lib/utils';

export const Journal: React.FC = () => {
  const terms = ['Prelim', 'Midterm', 'Pre-Finals', 'Finals'] as const;
  const [activeTerm, setActiveTerm] = useState<number>(0);
  const [isRecording, setIsRecording] = useState(false);
  const [isImproving, setIsImproving] = useState(false);
  const [content, setContent] = useState('');
  const [summaries, setSummaries] = useState<{a: string, b: string} | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const history = [
    { term: 'Prelim', date: 'Oct 20, 2024', status: 'Approved' },
    { term: 'Midterm', date: 'Nov 15, 2024', status: 'Pending' },
    { term: 'Pre-Finals', date: '—', status: 'Missing' },
    { term: 'Finals', date: '—', status: 'Missing' },
  ];

  const handleRecord = () => {
    if (isRecording) {
      setIsRecording(false);
      setIsGenerating(true);
      setTimeout(() => {
        setSummaries({
          a: "Focused on database optimization using eager loading to reduce latency. Improved the dashboard user experience by 40% while implementing the PDF reporting module.",
          b: "Addressed system bottlenecks by refactoring SQL queries and adding indexes. Began integration of the jsPDF library for automated document generation."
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
        a: "During this period, I optimized legacy database architectures by implementing eager loading and strategic indexing, achieving a 40% reduction in query times.",
        b: "I mitigated performance issues by refactoring complex SQL joins and spearheaded a comprehensive reporting system using jsPDF."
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
    <div className="space-y-6 pb-12">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Editor */}
        <div className="lg:col-span-2 space-y-5">
          <Card 
            title={`${terms[activeTerm]} Journal`}
            action={
              <div className="flex gap-1.5">
                {terms.map((term, idx) => (
                  <button
                    key={term}
                    onClick={() => setActiveTerm(idx)}
                    className={cn(
                      "px-2.5 h-7 rounded-lg flex items-center justify-center text-xs font-medium transition-colors whitespace-nowrap",
                      activeTerm === idx 
                        ? 'bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950' 
                        : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-700'
                    )}
                  >
                    {term}
                  </button>
                ))}
              </div>
            }
          >
            <div className="space-y-5">
              {/* AI toolbar */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-3 p-4 bg-zinc-50 dark:bg-zinc-800/50 rounded-xl border border-zinc-100 dark:border-zinc-800">
                <div className="flex items-center gap-3 flex-1">
                  <div className={cn(
                    "w-9 h-9 rounded-lg flex items-center justify-center shrink-0 transition-colors",
                    isRecording ? "bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 animate-pulse" : "bg-white dark:bg-zinc-900 text-zinc-500 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-700"
                  )}>
                    {isRecording ? <MicOff size={18} /> : <Mic size={18} />}
                  </div>
                  <div>
                    <p className="text-xs text-zinc-400 dark:text-zinc-500">Hub Logic</p>
                    <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">Speech to Summary</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Button 
                    variant={isRecording ? "primary" : "secondary"} size="sm"
                    onClick={handleRecord} disabled={isGenerating}
                  >
                    {isRecording ? "Stop" : "Dictate"}
                  </Button>
                  <Button 
                    variant="secondary" size="sm"
                    icon={<Sparkles size={14} className={isImproving ? "animate-spin" : ""} />}
                    onClick={handleImprove} disabled={!content || isImproving || isGenerating}
                  >
                    Refine
                  </Button>
                </div>
              </div>

              {/* Loading */}
              {isGenerating && (
                <div className="p-6 border border-dashed border-zinc-200 dark:border-zinc-700 rounded-xl flex flex-col items-center justify-center gap-2">
                  <RefreshCw className="animate-spin text-zinc-400" size={20} />
                  <span className="text-xs text-zinc-400">Processing...</span>
                </div>
              )}

              {/* AI options */}
              {summaries && (
                <div className="space-y-3">
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 flex items-center gap-1.5">
                    <Sparkles size={13} /> Pick one:
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {(['a', 'b'] as const).map((key, idx) => (
                      <button
                        key={key}
                        onClick={() => selectSummary(key)}
                        className="p-4 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-xl hover:border-zinc-900 dark:hover:border-zinc-400 cursor-pointer transition-all text-left group"
                      >
                        <p className="text-[11px] text-zinc-400 dark:text-zinc-500 mb-2 font-medium">Option {idx + 1}</p>
                        <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed group-hover:text-zinc-900 dark:group-hover:text-zinc-100">{summaries[key]}</p>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Textarea */}
              <Input 
                label="Journal Narrative" 
                as="textarea" 
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Your recorded summary will appear here for final editing..." 
                className="h-[300px]" 
              />

              {/* Footer */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pt-4 border-t border-zinc-100 dark:border-zinc-800 gap-3">
                <span className="text-xs text-zinc-400">
                  {content.split(/\s+/).filter(x => x).length} words
                </span>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={() => setContent('')}>Clear</Button>
                  <Button variant="primary" size="sm" icon={<Send size={14} />}>Submit {terms[activeTerm]}</Button>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* History sidebar */}
        <div className="space-y-5">
          <Card title="History">
            <div className="space-y-1">
              {history.map((item, i) => (
                <div key={i} className="p-3 rounded-lg hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors space-y-2">
                  <div className="flex justify-between items-start gap-2">
                    <div>
                      <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">{item.term}</p>
                      <p className="text-[11px] text-zinc-400 dark:text-zinc-500 mt-0.5">{item.date}</p>
                    </div>
                    <Badge variant={item.status === 'Approved' ? 'success' : item.status === 'Pending' ? 'warning' : 'neutral'}>
                      {item.status === 'Approved' ? 'Verified' : item.status === 'Pending' ? 'In Review' : 'Missing'}
                    </Badge>
                  </div>
                  <div className="flex items-start gap-2 p-2 rounded-lg bg-zinc-50 dark:bg-zinc-800/50 text-xs">
                    {item.status === 'Approved' ? <CheckCircle2 size={12} className="text-zinc-500 mt-0.5 shrink-0" /> :
                     item.status === 'Pending' ? <Clock size={12} className="text-zinc-400 mt-0.5 shrink-0" /> :
                     <AlertCircle size={12} className="text-zinc-300 mt-0.5 shrink-0" />}
                    <p className="text-zinc-500 dark:text-zinc-400 leading-relaxed">
                      {item.status === 'Approved' ? 'Verification successful.' : item.status === 'Pending' ? 'In review queue.' : 'Awaiting submission.'}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card className="bg-zinc-50 dark:bg-zinc-800/50 border-zinc-100 dark:border-zinc-800" title="Adviser Note">
            <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
              Journals must be submitted after reaching 300 practicum hours.
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
};
