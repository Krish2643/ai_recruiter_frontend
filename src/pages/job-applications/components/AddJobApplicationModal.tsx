import { useState } from 'react';
import { useMutation, useQueryClient } from 'react-query';
import { toast } from 'sonner';

import { KeenIcon } from '@/components';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select';

import { createJobApplication } from '@/api/job-applications';
import { JobApplicationStatus } from '@/api/types';

interface AddJobApplicationModalProps {
  onClose: () => void;
  onSave: () => void;
}

const AddJobApplicationModal = ({ onClose, onSave }: AddJobApplicationModalProps) => {
  const queryClient = useQueryClient();
  const [formData, setFormData] = useState({
    jobTitle: '',
    companyName: '',
    applicationDate: new Date().toISOString().split('T')[0],
    status: 'Applied' as JobApplicationStatus,
    notes: '',
    location: '',
    salary: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.jobTitle.trim()) {
      newErrors.jobTitle = 'Job Title is required';
    }

    if (!formData.companyName.trim()) {
      newErrors.companyName = 'Company Name is required';
    }

    if (!formData.applicationDate) {
      newErrors.applicationDate = 'Application Date is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const createMutation = useMutation(createJobApplication, {
    onSuccess: () => {
      toast.success('Job application added successfully!');
      queryClient.invalidateQueries({ queryKey: ['job-applications'] });
      onSave();
    },
    onError: (error: any) => {
      const message = error?.response?.data?.message || error?.message || 'Failed to save application.';
      toast.error(message);
    }
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      toast.error('Please correct the errors in the form.');
      return;
    }

    await createMutation.mutateAsync({
      jobTitle: formData.jobTitle.trim(),
      companyName: formData.companyName.trim(),
      applicationDate: formData.applicationDate,
      status: formData.status,
      notes: formData.notes?.trim() || undefined,
      location: formData.location?.trim() || undefined,
      salary: formData.salary?.trim() || undefined
    });
  };

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4"
      style={{ zIndex: 9999 }}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <h5 className="text-xl font-semibold text-gray-900">Add Job Application</h5>
            <Button
              type="button"
              variant="light"
              size="sm"
              onClick={onClose}
              aria-label="Close modal"
            >
              <KeenIcon icon="cross" className="text-sm" />
            </Button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} noValidate>
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Job Title */}
                <div>
                  <label htmlFor="jobTitle" className="block text-sm font-medium text-gray-700 mb-2">
                    Job Title <span className="text-red-500">*</span>
                  </label>
                  <Input
                    id="jobTitle"
                    type="text"
                    className={errors.jobTitle ? 'border-red-500 focus:border-red-500' : ''}
                    placeholder="Software Engineer, Marketing Associate..."
                    value={formData.jobTitle}
                    onChange={(e) => handleInputChange('jobTitle', e.target.value)}
                    required
                    aria-describedby={errors.jobTitle ? 'jobTitle-error' : undefined}
                  />
                  {errors.jobTitle && (
                    <div id="jobTitle-error" className="text-red-500 text-sm mt-1" role="alert">
                      {errors.jobTitle}
                    </div>
                  )}
                </div>

                {/* Company Name */}
                <div>
                  <label htmlFor="companyName" className="block text-sm font-medium text-gray-700 mb-2">
                    Company Name <span className="text-red-500">*</span>
                  </label>
                  <Input
                    id="companyName"
                    type="text"
                    className={errors.companyName ? 'border-red-500 focus:border-red-500' : ''}
                    placeholder="Google, Infosys, Deloitte..."
                    value={formData.companyName}
                    onChange={(e) => handleInputChange('companyName', e.target.value)}
                    required
                    aria-describedby={errors.companyName ? 'companyName-error' : undefined}
                  />
                  {errors.companyName && (
                    <div id="companyName-error" className="text-red-500 text-sm mt-1" role="alert">
                      {errors.companyName}
                    </div>
                  )}
                </div>

                {/* Application Date */}
                <div>
                  <label htmlFor="applicationDate" className="block text-sm font-medium text-gray-700 mb-2">
                    Applied Date <span className="text-red-500">*</span>
                  </label>
                  <Input
                    id="applicationDate"
                    type="date"
                    className={errors.applicationDate ? 'border-red-500 focus:border-red-500' : ''}
                    value={formData.applicationDate}
                    onChange={(e) => handleInputChange('applicationDate', e.target.value)}
                    required
                    aria-describedby={errors.applicationDate ? 'applicationDate-error' : undefined}
                  />
                  {errors.applicationDate && (
                    <div id="applicationDate-error" className="text-red-500 text-sm mt-1" role="alert">
                      {errors.applicationDate}
                    </div>
                  )}
                </div>

                {/* Status */}
                <div>
                  <label htmlFor="status" className="block text-sm font-medium text-gray-700 mb-2">
                    Application Status <span className="text-red-500">*</span>
                  </label>
                  <Select value={formData.status} onValueChange={(value) => handleInputChange('status', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Applied">Applied</SelectItem>
                      <SelectItem value="Interview">Interview</SelectItem>
                      <SelectItem value="Offer">Offer</SelectItem>
                      <SelectItem value="Rejected">Rejected</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              {/* Notes */}
              <div>
                <label htmlFor="notes" className="block text-sm font-medium text-gray-700 mb-2">
                  Notes <span className="text-gray-500">(Optional)</span>
                </label>
                <Textarea
                  id="notes"
                  rows={4}
                  placeholder="Added via referral, waiting for HR response..."
                  value={formData.notes}
                  onChange={event => handleInputChange('notes', event.target.value)}
                  aria-describedby="notes-help"
                />
                <div id="notes-help" className="text-gray-500 text-sm mt-1">
                  Add any additional notes about this application
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-2">
                    Location <span className="text-gray-500">(Optional)</span>
                  </label>
                  <Input
                    id="location"
                    type="text"
                    placeholder="San Francisco, CA or Remote"
                    value={formData.location}
                    onChange={event => handleInputChange('location', event.target.value)}
                  />
                </div>
                <div>
                  <label htmlFor="salary" className="block text-sm font-medium text-gray-700 mb-2">
                    Salary Range <span className="text-gray-500">(Optional)</span>
                  </label>
                  <Input
                    id="salary"
                    type="text"
                    placeholder="$100k - $130k"
                    value={formData.salary}
                    onChange={event => handleInputChange('salary', event.target.value)}
                  />
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="flex justify-end gap-3 mt-8 pt-6 border-t border-gray-200">
              <Button
                type="button"
                variant="light"
                onClick={onClose}
                disabled={createMutation.isLoading}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={
                  createMutation.isLoading ||
                  !formData.jobTitle.trim() ||
                  !formData.companyName.trim() ||
                  !formData.applicationDate
                }
              >
                {createMutation.isLoading ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                    Saving...
                  </>
                ) : (
                  <>
                    <KeenIcon icon="check" className="text-sm me-2" />
                    Save Application
                  </>
                )}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export { AddJobApplicationModal };