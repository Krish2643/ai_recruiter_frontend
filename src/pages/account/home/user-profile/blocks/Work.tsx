import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

interface WorkValues {
  language: string;
  availability: string;
  hourlyRate: string;
  bio: string;
}

interface WorkProps {
  values: WorkValues;
  skillsValue: string;
  onChange: <K extends keyof WorkValues>(field: K, value: WorkValues[K]) => void;
  onSkillsChange: (value: string) => void;
}

const Work = ({ values, skillsValue, onChange, onSkillsChange }: WorkProps) => {
  return (
    <div className="card min-w-full">
      <div className="card-header flex-col items-start gap-2">
        <div>
          <h3 className="card-title">Work Preferences</h3>
          <p className="text-sm text-gray-500">
            Let teams know how you prefer to collaborate and what you're great at.
          </p>
        </div>
      </div>

      <div className="card-body space-y-4">
        <div className="grid gap-4">
          <label className="form-label text-gray-900" htmlFor="language">
            Primary language
          </label>
          <Input
            id="language"
            value={values.language}
            onChange={event => onChange('language', event.target.value)}
            placeholder="English, Spanish, etc."
          />
        </div>

        <div className="grid gap-4">
          <label className="form-label text-gray-900" htmlFor="availability">
            Availability
          </label>
          <Input
            id="availability"
            value={values.availability}
            onChange={event => onChange('availability', event.target.value)}
            placeholder="e.g. 32 hours a week"
          />
        </div>

        <div className="grid gap-4">
          <label className="form-label text-gray-900" htmlFor="hourlyRate">
            Hourly rate
          </label>
          <Input
            id="hourlyRate"
            value={values.hourlyRate}
            onChange={event => onChange('hourlyRate', event.target.value)}
            placeholder="$60 / hour"
          />
        </div>

        <div className="grid gap-4">
          <label className="form-label text-gray-900" htmlFor="skills">
            Skills
          </label>
          <Input
            id="skills"
            value={skillsValue}
            onChange={event => onSkillsChange(event.target.value)}
            placeholder="Design, Recruiting, Communication..."
          />
          <p className="text-xs text-gray-500">Separate skills with commas.</p>
        </div>

        <div className="grid gap-4">
          <label className="form-label text-gray-900" htmlFor="bio">
            About
          </label>
          <Textarea
            id="bio"
            rows={4}
            value={values.bio}
            onChange={event => onChange('bio', event.target.value)}
            placeholder="Tell companies how you like to collaborate, what excites you, or what you're looking for."
          />
        </div>
      </div>
    </div>
  );
};

export { Work };

