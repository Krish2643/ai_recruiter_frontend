import { useEffect, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from 'react-query';
import { toast } from 'sonner';

import { Button } from '@/components/ui/button';
import { type UserModel } from '@/auth';
import { fetchCurrentUserProfile, updateCurrentUserProfile } from '@/api/user';
import { BasicSettings, PersonalInfo, Work } from './blocks';

const AccountUserProfileContent = () => {
  const queryClient = useQueryClient();
  const { data, isLoading } = useQuery({
    queryKey: ['user-profile'],
    queryFn: fetchCurrentUserProfile
  });
  const [profile, setProfile] = useState<UserModel | null>(null);
  const [skillsInput, setSkillsInput] = useState('');

  useEffect(() => {
    if (data) {
      setProfile({
        availability: data.availability ?? 'Available now',
        hourlyRate: data.hourlyRate ?? '',
        bio: data.bio ?? '',
        ...data
      });
      setSkillsInput((data.skills ?? []).join(', '));
    }
  }, [data]);

  const updateMutation = useMutation(updateCurrentUserProfile, {
    onSuccess: updatedUser => {
      setProfile(updatedUser);
      setSkillsInput((updatedUser.skills ?? []).join(', '));
      queryClient.setQueryData(['user-profile'], updatedUser);
      toast.success('Profile updated successfully');
    },
    onError: (error: any) => {
      const message =
        error?.response?.data?.message || error?.message || 'Failed to update profile.';
      toast.error(message);
    }
  });

  const handleFieldChange = <K extends keyof UserModel>(field: K, value: UserModel[K]) => {
    setProfile(prev => (prev ? { ...prev, [field]: value } : prev));
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!profile) {
      return;
    }

    const payload: UserModel = {
      ...profile,
      skills: skillsInput
        ? skillsInput
            .split(',')
            .map(skill => skill.trim())
            .filter(Boolean)
        : []
    };

    updateMutation.mutate(payload);
  };

  if (isLoading || !profile) {
    return (
      <div className="card">
        <div className="card-body py-12 text-center">
          <div className="spinner-border text-primary" role="status" />
          <p className="mt-4 text-sm text-gray-600">Loading profile...</p>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5 lg:gap-7.5">
        <PersonalInfo
          values={{
            fullname: profile.fullname ?? '',
            occupation: profile.occupation ?? '',
            companyName: profile.companyName ?? '',
            phone: profile.phone ?? ''
          }}
          onChange={handleFieldChange}
        />

        <Work
          values={{
            language: (profile.language as string) ?? '',
            availability: profile.availability ?? '',
            hourlyRate: profile.hourlyRate ?? '',
            bio: profile.bio ?? ''
          }}
          skillsValue={skillsInput}
          onSkillsChange={setSkillsInput}
          onChange={handleFieldChange}
        />
      </div>

      <BasicSettings
        values={{
          email: profile.email ?? '',
          phone: profile.phone ?? '',
          username: profile.username ?? ''
        }}
        onChange={handleFieldChange}
      />

      <div className="flex justify-end">
        <Button type="submit" disabled={updateMutation.isLoading}>
          {updateMutation.isLoading ? 'Saving...' : 'Save Changes'}
        </Button>
      </div>
    </form>
  );
};

export { AccountUserProfileContent };

