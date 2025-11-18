import { Input } from '@/components/ui/input';
import { CrudAvatarUpload } from '@/partials/crud';

interface PersonalInfoValues {
  fullname: string;
  occupation: string;
  companyName: string;
  phone: string;
}

interface PersonalInfoProps {
  values: PersonalInfoValues;
  onChange: <K extends keyof PersonalInfoValues>(field: K, value: PersonalInfoValues[K]) => void;
}

const PersonalInfo = ({ values, onChange }: PersonalInfoProps) => {
  return (
    <div className="card min-w-full">
      <div className="card-header flex-col items-start gap-2">
        <div>
          <h3 className="card-title">Personal Info</h3>
          <p className="text-sm text-gray-500">
            This information is visible across your account and public profile.
          </p>
        </div>
      </div>
      <div className="card-body space-y-6">
        <div className="flex items-center gap-4">
          <CrudAvatarUpload />
          <div>
            <p className="text-sm font-medium text-gray-900">Profile Photo</p>
            <p className="text-xs text-gray-500">150x150px JPEG or PNG</p>
          </div>
        </div>

        <div className="grid gap-4">
          <label className="form-label text-gray-900" htmlFor="fullName">
            Full Name
          </label>
          <Input
            id="fullName"
            value={values.fullname}
            onChange={event => onChange('fullname', event.target.value)}
            placeholder="Enter your full name"
          />
        </div>

        <div className="grid gap-4">
          <label className="form-label text-gray-900" htmlFor="occupation">
            Role / Title
          </label>
          <Input
            id="occupation"
            value={values.occupation}
            onChange={event => onChange('occupation', event.target.value)}
            placeholder="Product Designer, Recruiter, etc."
          />
        </div>

        <div className="grid gap-4">
          <label className="form-label text-gray-900" htmlFor="company">
            Company / Team
          </label>
          <Input
            id="company"
            value={values.companyName}
            onChange={event => onChange('companyName', event.target.value)}
            placeholder="Where do you currently work?"
          />
        </div>

        <div className="grid gap-4">
          <label className="form-label text-gray-900" htmlFor="phone">
            Phone
          </label>
          <Input
            id="phone"
            value={values.phone}
            onChange={event => onChange('phone', event.target.value)}
            placeholder="+1 555 123 4567"
          />
        </div>
      </div>
    </div>
  );
};

export { PersonalInfo };
