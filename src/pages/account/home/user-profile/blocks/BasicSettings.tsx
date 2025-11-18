import { Input } from '@/components/ui/input';

interface BasicSettingsValues {
  email: string;
  phone: string;
  username: string;
}

interface BasicSettingsProps {
  values: BasicSettingsValues;
  onChange: <K extends keyof BasicSettingsValues>(field: K, value: BasicSettingsValues[K]) => void;
}

const BasicSettings = ({ values, onChange }: BasicSettingsProps) => {
  return (
    <div className="card min-w-full">
      <div className="card-header flex-col items-start gap-2">
        <div>
          <h3 className="card-title">Account & Contact</h3>
          <p className="text-sm text-gray-500">
            These details are used to communicate with you and secure your account.
          </p>
        </div>
      </div>

      <div className="card-body space-y-4">
        <div className="grid gap-4">
          <label className="form-label text-gray-900" htmlFor="email">
            Email address
          </label>
          <Input
            id="email"
            type="email"
            value={values.email}
            onChange={event => onChange('email', event.target.value)}
            placeholder="you@example.com"
          />
        </div>

        <div className="grid gap-4">
          <label className="form-label text-gray-900" htmlFor="username">
            Username
          </label>
          <Input
            id="username"
            value={values.username}
            onChange={event => onChange('username', event.target.value)}
            placeholder="your-username"
          />
        </div>

        <div className="grid gap-4">
          <label className="form-label text-gray-900" htmlFor="contact-phone">
            Contact phone
          </label>
          <Input
            id="contact-phone"
            value={values.phone}
            onChange={event => onChange('phone', event.target.value)}
            placeholder="+1 555 123 4567"
          />
        </div>
      </div>
    </div>
  );
};

export { BasicSettings };

