import React from 'react';

export const CompletionPreview: React.FC = () => {
  return (
    <>
      <div className="text-center mb-8">
        <h1 className="text-xl font-bold uppercase tracking-widest">Certificate of Completion</h1>
        <h3 className="text-sm font-normal">(Practicum / On-the-Job Training)</h3>
      </div>

      <div className="space-y-8 text-center pt-8">
        <p className="text-sm italic">This is to certify that</p>
        
        <div className="py-4">
          <h2 className="text-2xl font-bold border-b-2 border-zinc-900 dark:border-zinc-100 inline-block px-8 pb-1">
            [STUDENT NAME]
          </h2>
          <p className="text-xs text-zinc-500 mt-2 uppercase tracking-widest">Student Trainee</p>
        </div>

        <p className="text-sm leading-relaxed max-w-xl mx-auto">
          has successfully completed the required <strong>460 hours</strong> of On-the-Job Training 
          as a requirement for the degree of <strong>[STUDENT COURSE]</strong>.
        </p>

        <p className="text-sm leading-relaxed max-w-xl mx-auto">
          The training was conducted at <strong>[COMPANY NAME]</strong> 
          from <span className="border-b border-zinc-400 dark:border-zinc-600 px-4">[START DATE]</span> 
          to <span className="border-b border-zinc-400 dark:border-zinc-600 px-4">[END DATE]</span>.
        </p>

        <p className="text-sm pt-4">
          Issued this <span className="border-b border-zinc-400 dark:border-zinc-600 px-2">[DAY]</span> day of 
          <span className="border-b border-zinc-400 dark:border-zinc-600 px-4">[MONTH]</span>, 2026.
        </p>

        <div className="pt-20 flex justify-center gap-24">
          <div className="text-center">
            <div className="w-48 border-t border-zinc-800 dark:border-zinc-200 pt-1 text-sm font-bold uppercase tracking-tighter">
              [SUPERVISOR NAME]
            </div>
            <p className="text-[10px] text-zinc-500">Company Supervisor</p>
          </div>
          <div className="text-center">
            <div className="w-48 border-t border-zinc-800 dark:border-zinc-200 pt-1 text-sm font-bold uppercase tracking-tighter">
              [MANAGER NAME]
            </div>
            <p className="text-[10px] text-zinc-500">HR Manager / Dept. Head</p>
          </div>
        </div>

        <div className="pt-12 text-[10px] text-zinc-400 italic">
          This document serves as proof of fulfillment of the practicum hours and performance standards.
        </div>
      </div>
    </>
  );
};
