import React from 'react';
import { FillableField } from '@/src/components/compose/FillableField';

interface EndorsementPreviewProps {
  fieldValues?: Record<string, string>;
  onFieldClick?: (fieldLabel: string) => void;
}

export const EndorsementPreview: React.FC<EndorsementPreviewProps> = ({
  fieldValues = {},
  onFieldClick = () => {}
}) => {
  const val = (key: string) => fieldValues[key] || '';

  const today = new Date();
  const dateStr = val('Date') || today.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

  return (
    <>
      <div className="text-center mb-8">
        <h1 className="text-xl font-bold uppercase tracking-widest">Endorsement Letter</h1>
        <h3 className="text-sm font-normal">(Student Endorsement for On-the-Job Training)</h3>
      </div>

      <div className="space-y-6 text-sm text-justify leading-relaxed">
        <p className="text-right text-xs text-zinc-500">{dateStr}</p>

        <div className="space-y-0.5">
          <p className="font-semibold text-black dark:text-white">
            <FillableField label="Contact Person" value={val('Contact Person')} onClick={onFieldClick} inline />
          </p>
          <p><FillableField label="Company Name" value={val('Company Name')} onClick={onFieldClick} inline /></p>
          <p><FillableField label="Company Address" value={val('Company Address')} onClick={onFieldClick} inline /></p>
        </div>

        <p>Dear <FillableField label="Contact Person" value={val('Contact Person')} onClick={onFieldClick} inline />,</p>

        <p>Greetings of peace!</p>

        <p>
          We are pleased to endorse <FillableField label="Student Name" value={val('Student Name')} onClick={onFieldClick} inline />,
          a student of [SCHOOL NAME] - DEMO currently enrolled
          in <FillableField label="Course/Section" value={val('Course/Section')} onClick={onFieldClick} inline />,
          to undergo On-the-Job Training (OJT) / Practicum
          at <FillableField label="Company Name" value={val('Company Name')} onClick={onFieldClick} inline />.
        </p>

        <p>
          The student is required to complete a minimum of <FillableField label="Required Hours" value={val('Required Hours')} onClick={onFieldClick} inline /> hours
          of industry immersion as part of the academic requirement for the program.
        </p>

        <p>
          We humbly request your kind consideration in accepting the student and providing a meaningful learning experience.
          The student has completed all pre-deployment academic requirements and is ready for deployment.
        </p>

        <p>
          For any concerns or coordination, please do not hesitate to contact us
          at <FillableField label="School Contact" value={val('School Contact')} onClick={onFieldClick} inline /> or
          email <FillableField label="School Email" value={val('School Email')} onClick={onFieldClick} inline />.
        </p>

        <p>Thank you for your continued support to our academic programs.</p>

        <p className="pt-4">Respectfully,</p>

        <div className="pt-12 flex justify-between">
          <div className="text-center w-5/12">
            <div className="border-t border-zinc-800 dark:border-zinc-200 pt-1 font-bold">
              <FillableField label="Practicum Coordinator Name" value={val('Practicum Coordinator Name')} onClick={onFieldClick} />
            </div>
            <div className="text-xs text-zinc-500 mt-1">Practicum Coordinator</div>
            <div className="text-xs text-zinc-500">[SCHOOL NAME] - DEMO</div>
          </div>
          <div className="text-center w-5/12">
            <div className="border-t border-zinc-800 dark:border-zinc-200 pt-1 font-bold">Noted By</div>
            <div className="text-xs text-zinc-500 mt-1">School Administrator</div>
            <div className="text-xs text-zinc-500">[SCHOOL NAME] - DEMO</div>
          </div>
        </div>
      </div>
    </>
  );
};
