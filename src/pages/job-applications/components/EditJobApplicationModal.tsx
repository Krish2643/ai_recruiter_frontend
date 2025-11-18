import { useState, useEffect } from 'react';
import { useMutation, useQueryClient } from 'react-query';
import { toast } from 'sonner';

import { KeenIcon } from '@/components';
import { updateJobApplication } from '@/api/job-applications';

interface JobApplication {
  id: string;
  jobTitle: string;
  companyName: string;
  applicationDate: string;
  status: 'Applied' | 'Interview' | 'Offer' | 'Rejected';
  notes?: string;
}

interface EditJobApplicationModalProps {
  application: JobApplication;
  onClose: () => void;
  onSave: () => void;
}

const EditJobApplicationModal = ({ application, onClose, onSave }: EditJobApplicationModalProps) => {
  const [formData, setFormData] = useState({
    jobTitle: application.jobTitle,
    companyName: application.companyName,
    applicationDate: application.applicationDate,
    status: application.status,
    notes: application.notes || ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const queryClient = useQueryClient();

  useEffect(() => {
    setFormData({
      jobTitle: application.jobTitle,
      companyName: application.companyName,
      applicationDate: application.applicationDate,
      status: application.status,
      notes: application.notes || ''
    });
  }, [application]);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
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

  const updateMutation = useMutation(
    (payload: typeof formData) => updateJobApplication(application.id, payload),
    {
      onSuccess: () => {
        toast.success('Job application updated successfully!');
        queryClient.invalidateQueries({ queryKey: ['job-applications'] });
        onSave();
      },
      onError: (error: any) => {
        const message = error?.response?.data?.message || error?.message || 'Failed to update application.';
        toast.error(message);
      }
    }
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    await updateMutation.mutateAsync({
      jobTitle: formData.jobTitle.trim(),
      companyName: formData.companyName.trim(),
      applicationDate: formData.applicationDate,
      status: formData.status,
      notes: formData.notes?.trim() || undefined
    });
  };

  return (
    <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
      <div className="modal-dialog modal-lg">
        <div className="modal-content">
          {/* Header */}
          <div className="modal-header">
            <h5 className="modal-title">Edit Job Application</h5>
            <button
              type="button"
              className="btn btn-sm btn-light"
              onClick={onClose}
            >
              <KeenIcon icon="cross" className="text-sm" />
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit}>
            <div className="modal-body">
              <div className="row g-4">
                {/* Job Title */}
                <div className="col-12">
                  <label className="form-label">
                    Job Title <span className="text-danger">*</span>
                  </label>
                  <input
                    type="text"
                    className={`form-control ${errors.jobTitle ? 'is-invalid' : ''}`}
                    placeholder="e.g., Senior Frontend Developer"
                    value={formData.jobTitle}
                    onChange={(e) => handleInputChange('jobTitle', e.target.value)}
                  />
                  {errors.jobTitle && (
                    <div className="invalid-feedback">{errors.jobTitle}</div>
                  )}
                </div>

                {/* Company Name */}
                <div className="col-12">
                  <label className="form-label">
                    Company Name <span className="text-danger">*</span>
                  </label>
                  <input
                    type="text"
                    className={`form-control ${errors.companyName ? 'is-invalid' : ''}`}
                    placeholder="e.g., Tech Corp"
                    value={formData.companyName}
                    onChange={(e) => handleInputChange('companyName', e.target.value)}
                  />
                  {errors.companyName && (
                    <div className="invalid-feedback">{errors.companyName}</div>
                  )}
                </div>

                {/* Application Date */}
                <div className="col-md-6">
                  <label className="form-label">
                    Application Date <span className="text-danger">*</span>
                  </label>
                  <input
                    type="date"
                    className={`form-control ${errors.applicationDate ? 'is-invalid' : ''}`}
                    value={formData.applicationDate}
                    onChange={(e) => handleInputChange('applicationDate', e.target.value)}
                  />
                  {errors.applicationDate && (
                    <div className="invalid-feedback">{errors.applicationDate}</div>
                  )}
                </div>

                {/* Status */}
                <div className="col-md-6">
                  <label className="form-label">Status</label>
                  <select
                    className="form-select"
                    value={formData.status}
                    onChange={(e) => handleInputChange('status', e.target.value)}
                  >
                    <option value="Applied">Applied</option>
                    <option value="Interview">Interview</option>
                    <option value="Offer">Offer</option>
                    <option value="Rejected">Rejected</option>
                  </select>
                </div>

                {/* Notes */}
                <div className="col-12">
                  <label className="form-label">Notes (Optional)</label>
                  <textarea
                    className="form-control"
                    rows={3}
                    placeholder="Add any additional notes about this application..."
                    value={formData.notes}
                    onChange={(e) => handleInputChange('notes', e.target.value)}
                  />
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-light"
                onClick={onClose}
                disabled={updateMutation.isLoading}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn btn-primary"
                disabled={updateMutation.isLoading}
              >
                {updateMutation.isLoading ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                    Updating...
                  </>
                ) : (
                  <>
                    <KeenIcon icon="check" className="text-sm me-2" />
                    Update Application
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export { EditJobApplicationModal };
