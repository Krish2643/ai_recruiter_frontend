import { useState } from 'react';
import { KeenIcon } from '@/components';
import { toast } from 'sonner';

interface ProfileData {
  fullName: string;
  email: string;
  phone: string;
  education: {
    degree: string;
    institution: string;
    year: string;
  };
  skills: string[];
  bio: string;
  profilePicture?: string;
}

const ProfileSection = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [profileData, setProfileData] = useState<ProfileData>({
    fullName: 'John Doe',
    email: 'john.doe@example.com',
    phone: '+1 (555) 123-4567',
    education: {
      degree: 'Bachelor of Computer Science',
      institution: 'University of Technology',
      year: '2020'
    },
    skills: ['React', 'TypeScript', 'Node.js', 'Python', 'AWS'],
    bio: 'Passionate software developer with 3+ years of experience in full-stack development. I love creating innovative solutions and working with modern technologies.',
    profilePicture: undefined
  });

  const [formData, setFormData] = useState<ProfileData>(profileData);
  const [newSkill, setNewSkill] = useState('');

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleEducationChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      education: {
        ...prev.education,
        [field]: value
      }
    }));
  };

  const addSkill = () => {
    if (newSkill.trim() && !formData.skills.includes(newSkill.trim())) {
      setFormData(prev => ({
        ...prev,
        skills: [...prev.skills, newSkill.trim()]
      }));
      setNewSkill('');
    }
  };

  const removeSkill = (skillToRemove: string) => {
    setFormData(prev => ({
      ...prev,
      skills: prev.skills.filter(skill => skill !== skillToRemove)
    }));
  };

  const handleSave = async () => {
    setIsLoading(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setProfileData(formData);
      setIsEditing(false);
      toast.success('Profile updated successfully!');
    } catch (error) {
      toast.error('Failed to update profile. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancel = () => {
    setFormData(profileData);
    setIsEditing(false);
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) { // 5MB limit
        toast.error('File size must be less than 5MB');
        return;
      }
      
      if (!file.type.startsWith('image/')) {
        toast.error('Please upload an image file');
        return;
      }

      const reader = new FileReader();
      reader.onload = (e) => {
        setFormData(prev => ({
          ...prev,
          profilePicture: e.target?.result as string
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="space-y-6">
      {/* Profile Picture Section */}
      <div className="card">
        <div className="card-header">
          <h3 className="card-title">Profile Picture</h3>
        </div>
        <div className="card-body">
          <div className="flex items-center gap-6">
            <div className="relative">
              <div className="w-24 h-24 rounded-full bg-gray-200 flex items-center justify-center overflow-hidden">
                {formData.profilePicture ? (
                  <img 
                    src={formData.profilePicture} 
                    alt="Profile" 
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <KeenIcon icon="user" className="text-3xl text-gray-400" />
                )}
              </div>
              {isEditing && (
                <label className="absolute -bottom-2 -right-2 bg-primary text-white rounded-full p-2 cursor-pointer hover:bg-primary-active transition-colors">
                  <KeenIcon icon="camera" className="text-sm" />
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                </label>
              )}
            </div>
            <div>
              <h4 className="text-lg font-medium text-gray-900">
                {isEditing ? formData.fullName : profileData.fullName}
              </h4>
              <p className="text-sm text-gray-600">
                {isEditing ? formData.email : profileData.email}
              </p>
              {isEditing && (
                <p className="text-xs text-gray-500 mt-1">
                  Click the camera icon to upload a new photo
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Profile Information */}
      <div className="card">
        <div className="card-header">
          <h3 className="card-title">Personal Information</h3>
          <div className="flex items-center gap-2">
            {!isEditing ? (
              <button
                onClick={() => setIsEditing(true)}
                className="btn btn-sm btn-primary"
              >
                <KeenIcon icon="pencil" className="text-sm" />
                Edit Profile
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  onClick={handleSave}
                  disabled={isLoading}
                  className="btn btn-sm btn-primary"
                >
                  {isLoading ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                      Saving...
                    </>
                  ) : (
                    <>
                      <KeenIcon icon="check" className="text-sm" />
                      Save Changes
                    </>
                  )}
                </button>
                <button
                  onClick={handleCancel}
                  disabled={isLoading}
                  className="btn btn-sm btn-light"
                >
                  <KeenIcon icon="cross" className="text-sm" />
                  Cancel
                </button>
              </div>
            )}
          </div>
        </div>
        <div className="card-body">
          <div className="space-y-6">
            {/* Full Name */}
            <div>
              <label className="form-label text-sm font-medium text-gray-700 mb-2">Full Name</label>
              {isEditing ? (
                <input
                  type="text"
                  className="form-control"
                  value={formData.fullName}
                  onChange={(e) => handleInputChange('fullName', e.target.value)}
                />
              ) : (
                <p className="text-gray-900 text-base">{profileData.fullName}</p>
              )}
            </div>

            {/* Email */}
            <div>
              <label className="form-label text-sm font-medium text-gray-700 mb-2">Email</label>
              <p className="text-gray-900 text-base mb-1">{profileData.email}</p>
              <p className="text-xs text-gray-500">Email cannot be changed</p>
            </div>

            {/* Phone */}
            <div>
              <label className="form-label text-sm font-medium text-gray-700 mb-2">Phone (Optional)</label>
              {isEditing ? (
                <input
                  type="tel"
                  className="form-control"
                  value={formData.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                  placeholder="Enter your phone number"
                />
              ) : (
                <p className="text-gray-900 text-base">{profileData.phone}</p>
              )}
            </div>

            {/* Education */}
            <div>
              <label className="form-label text-sm font-medium text-gray-700 mb-2">Education</label>
              {isEditing ? (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Degree"
                    value={formData.education.degree}
                    onChange={(e) => handleEducationChange('degree', e.target.value)}
                  />
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Institution"
                    value={formData.education.institution}
                    onChange={(e) => handleEducationChange('institution', e.target.value)}
                  />
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Year"
                    value={formData.education.year}
                    onChange={(e) => handleEducationChange('year', e.target.value)}
                  />
                </div>
              ) : (
                <p className="text-gray-900 text-base">
                  {profileData.education.degree} from {profileData.education.institution} ({profileData.education.year})
                </p>
              )}
            </div>

            {/* Skills */}
            <div>
              <label className="form-label text-sm font-medium text-gray-700 mb-2">Skills</label>
              {isEditing ? (
                <div className="space-y-3">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      className="form-control flex-1"
                      placeholder="Add a skill"
                      value={newSkill}
                      onChange={(e) => setNewSkill(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && addSkill()}
                    />
                    <button
                      type="button"
                      onClick={addSkill}
                      className="btn btn-primary"
                    >
                      <KeenIcon icon="plus" className="text-sm" />
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {formData.skills.map((skill, index) => (
                      <span
                        key={index}
                        className="badge badge-primary flex items-center gap-1"
                      >
                        {skill}
                        <button
                          type="button"
                          onClick={() => removeSkill(skill)}
                          className="ml-1 hover:text-danger"
                        >
                          <KeenIcon icon="cross" className="text-xs" />
                        </button>
                      </span>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {profileData.skills.map((skill, index) => (
                    <span key={index} className="badge badge-light">
                      {skill}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Bio */}
            <div>
              <label className="form-label text-sm font-medium text-gray-700 mb-2">Bio / Career Objective</label>
              {isEditing ? (
                <textarea
                  className="form-control"
                  rows={4}
                  value={formData.bio}
                  onChange={(e) => handleInputChange('bio', e.target.value)}
                  placeholder="Tell us about yourself and your career goals..."
                />
              ) : (
                <p className="text-gray-900 text-base whitespace-pre-wrap">{profileData.bio}</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export { ProfileSection };
