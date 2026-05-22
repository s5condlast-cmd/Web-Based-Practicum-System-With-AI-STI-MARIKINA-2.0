import React from 'react';
import { FileText, Download, ExternalLink } from 'lucide-react';
import { Card } from '@/src/components/ui/Card';
import { Badge } from '@/src/components/ui/Badge';

interface PdfDocumentViewerProps {
  title: string;
  pdfUrl: string;
  studentName?: string;
}

export const PdfDocumentViewer: React.FC<PdfDocumentViewerProps> = ({
  title,
  pdfUrl,
  studentName
}) => {
  return (
    <Card className="min-h-[600px] flex flex-col pt-0 px-0 pb-0 overflow-hidden bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
       <div className="p-4 border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 flex justify-between items-center sticky top-0 z-10">
          <div className="flex items-center gap-3">
             <div className="w-8 h-8 rounded-lg bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center text-zinc-500 dark:text-zinc-400">
                <FileText size={16} />
             </div>
             <div>
               <h3 className="text-xs font-bold text-black dark:text-white uppercase tracking-wide">{title}</h3>
               <p className="text-[10px] text-zinc-500 dark:text-zinc-400 font-medium">
                 {studentName ? `Submitted by ${studentName}` : 'PDF Document'}
               </p>
             </div>
          </div>
          <div className="flex items-center gap-2">
             <Badge variant="outline" className="text-[10px] font-semibold uppercase border-black dark:border-white text-black dark:text-white hidden sm:inline-flex">
               .PDF
             </Badge>
             <a 
               href={pdfUrl} 
               target="_blank" 
               rel="noopener noreferrer"
               className="p-1.5 text-zinc-400 hover:text-black dark:hover:text-white transition-colors border border-transparent hover:border-zinc-200 dark:hover:border-zinc-800 rounded-md bg-zinc-50 dark:bg-zinc-900" 
               title="Open in New Tab"
             >
               <ExternalLink size={14} />
             </a>
             <a 
               href={pdfUrl} 
               download
               className="p-1.5 text-zinc-400 hover:text-black dark:hover:text-white transition-colors border border-transparent hover:border-zinc-200 dark:hover:border-zinc-800 rounded-md bg-zinc-50 dark:bg-zinc-900" 
               title="Download Document"
             >
               <Download size={14} />
             </a>
          </div>
       </div>

       <div className="flex-1 bg-zinc-200 dark:bg-zinc-800 overflow-y-auto flex justify-center p-4 sm:p-8 custom-scrollbar min-h-[550px]">
          {pdfUrl === '/sample-journal.pdf' ? (
            <div className="bg-white text-black w-full max-w-[800px] shadow-sm border border-zinc-300 p-12 sm:p-16 font-serif text-sm relative" style={{ minHeight: '1056px' }}>
              
              <div className="text-center mb-12 border-b-2 border-black pb-6">
                <h1 className="font-bold text-2xl uppercase tracking-[0.2em] mb-2">{title}</h1>
                <h2 className="text-sm tracking-widest uppercase text-zinc-600">On-the-Job Training Practicum</h2>
                <div className="mt-4 flex justify-between text-xs font-bold text-left w-full">
                  <div>
                    <p>Student: {studentName}</p>
                    <p>Company: Tech Solutions Inc.</p>
                  </div>
                  <div className="text-right">
                    <p>Period: April 01 - April 30, 2026</p>
                  </div>
                </div>
              </div>

              <div className="space-y-6 text-justify leading-relaxed text-base">
                <p>
                  <span className="ml-12"></span>During this&nbsp;&nbsp;&nbsp;period, I focused on learning the company's tech stack including React, Node.js, and PostgreSQL. My goal &nbsp;was to understand the codebase and start contributing to &nbsp;minor features.
                </p>
                <p>
                  <span className="ml-12"></span>I <span className="underline decoration-red-300 decoration-wavy underline-offset-4">recieved</span> training on database &nbsp;&nbsp;management and worked on optimizing SQL queries. I also shadowed the senior frontend developer for two&nbsp; days to understand their &nbsp;&nbsp;component architecture.
                </p>
                <p>
                  <span className="ml-12"></span>The main challenge I faced was adapting to the agile workflow&nbsp;&nbsp;and understanding the complex &nbsp;state management patterns used in the main&nbsp;&nbsp;application.
                </p>
                <p className="pt-4">
                  <span className="ml-12"></span><span className="inline-block translate-y-[2px]">Additionally</span>, I was tasked with creating a new feature that allows administrators to export user data as a PDF. This required me to research various libraries and I eventually decided to use jsPDF. The implementation took <span className="inline-block -translate-y-[1px] tracking-wider">longer</span> than expected due to some styling inconsistencies in the generated document, but it was a great learning experience.
                </p>
                
                <div className="mt-24 pt-8 grid grid-cols-2 gap-12">
                   <div className="text-center">
                     <div className="border-b border-black mb-2 w-full h-8"></div>
                     <p className="font-bold text-sm uppercase">{studentName}</p>
                     <p className="text-xs text-zinc-500">Student Trainee</p>
                   </div>
                   <div className="text-center">
                     <div className="border-b border-black mb-2 w-full h-8"></div>
                     <p className="font-bold text-sm uppercase">Mr. Juan Dela Cruz</p>
                     <p className="text-xs text-zinc-500">Industry Supervisor</p>
                   </div>
                </div>
              </div>
            </div>
          ) : (
            <iframe 
              src={pdfUrl}
              className="w-full h-full min-h-[550px] border-0 bg-white"
              title={`${title} - PDF Viewer`}
            />
          )}
       </div>
    </Card>
  );
};
