import React from 'react';
import { Card } from '@/src/components/ui/Card';
import { Button } from '@/src/components/ui/Button';
import { 
  FileText, 
  Upload, 
  Download, 
  Trash2,
  FileCheck,
  ClipboardList,
  Clock
} from 'lucide-react';
import { cn } from '@/src/lib/utils';

export const Templates: React.FC = () => {
  const templates = [
    {
      group: 'Before OJT Templates',
      items: [
        { name: 'Resume Template', type: 'DOCX', version: 'v1.0', updated: 'May 11, 2026', size: '320 KB' },
        { name: 'Letter of Consent', type: 'PDF', version: 'v2.1', updated: 'Apr 15, 2026', size: '1.2 MB' },
        { name: 'MOA Template', type: 'PDF', version: 'v1.0', updated: 'Mar 1, 2026', size: '2.5 MB' },
        { name: 'Endorsement Letter', type: 'DOCX', version: 'v3.0', updated: 'Apr 20, 2026', size: '850 KB' },
      ]
    },
    {
      group: 'In OJT Templates',
      items: [
        { name: 'Journal Template', type: 'DOCX', version: 'v1.0', updated: 'May 11, 2026', size: '280 KB' },
        { name: 'DTR Form', type: 'XLSX', version: 'v1.2', updated: 'Feb 10, 2026', size: '450 KB' },
        { name: 'Training Plan Form', type: 'DOCX', version: 'v2.0', updated: 'Jan 5, 2026', size: '920 KB' },
      ]
    },
    {
      group: 'Final Templates',
      items: [
        { name: 'Letter of Recognition', type: 'DOCX', version: 'v1.0', updated: 'May 11, 2026', size: '450 KB' },
        { name: 'OJT Certification', type: 'PDF', version: 'v1.0', updated: 'May 11, 2026', size: '380 KB' },
        { name: 'Evaluation Form', type: 'PDF', version: 'v1.0', updated: 'Jan 1, 2026', size: '1.5 MB' },
      ]
    }
  ];

  return (
    <div className="space-y-8 pb-12">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 tracking-tight">Official Templates</h1>
          <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400 mt-1">Manage blank forms and templates distributed to students</p>
        </div>
        <Button icon={<Upload size={16} />}>Upload New Template</Button>
      </div>

      <div className="space-y-8">
        {templates.map((section, idx) => (
          <div key={idx} className="space-y-4">
            <h3 className="text-xs font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider pl-1">{section.group}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {section.items.map((item, i) => (
                <Card key={i} className="flex flex-col relative group overflow-hidden">
                  <div className="flex justify-between items-start mb-6">
                    <div className="p-3 rounded-xl bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300">
                      {item.type === 'DOCX' ? <FileText size={20} /> : item.type === 'XLSX' ? <ClipboardList size={20} /> : <FileCheck size={20} />}
                    </div>
                    <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-2 text-zinc-400 hover:text-red-500 transition-colors" title="Delete Template">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                  
                  <div className="flex flex-col flex-1">
                    <h4 className="text-sm font-bold text-zinc-900 dark:text-zinc-100">{item.name}</h4>
                    <div className="flex items-center gap-2 mt-2 text-xs font-medium text-zinc-500 dark:text-zinc-400">
                      <span className="px-2 py-0.5 rounded-md bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300">
                        {item.version}
                      </span>
                      <span>·</span>
                      <span>{item.type}</span>
                      <span>·</span>
                      <span>{item.size}</span>
                    </div>
                    <div className="flex items-center gap-1.5 mt-3 text-[11px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-wide">
                      <Clock size={12} />
                      Updated {item.updated}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 mt-6 pt-4 border-t border-zinc-100 dark:border-zinc-800/50">
                    <Button variant="outline" size="sm" icon={<Download size={14} />} className="w-full justify-center">Download</Button>
                    <Button variant="secondary" size="sm" icon={<Upload size={14} />} className="w-full justify-center">Replace</Button>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
