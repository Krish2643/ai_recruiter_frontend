import { useRef, useState } from 'react';
import { useMutation, useQueryClient } from 'react-query';
import { toast } from 'sonner';

import { KeenIcon } from '@/components';
import { uploadDocument } from '@/api/documents';
import { DocumentItem } from '@/api/types';

interface UploadedFile {
  id: string;
  name: string;
  type: string;
  size: number;
  url: string;
  uploadDate: string;
}

const DocumentUpload = () => {
  const queryClient = useQueryClient();
  const [isDragOver, setIsDragOver] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [selectedType, setSelectedType] = useState<DocumentItem['type']>('cv');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const acceptedTypes = {
    'application/pdf': '.pdf',
    'application/msword': '.doc',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document': '.docx'
  };

  const maxFileSize = 10 * 1024 * 1024; // 10MB per requirements

  const uploadMutation = useMutation(uploadDocument, {
    onMutate: () => {
      setUploading(true);
      setUploadProgress(0);
    },
    onSuccess: (_, variables) => {
      setUploadProgress(100);
      toast.success(`${variables.file.name} uploaded successfully!`);
      queryClient.invalidateQueries({ queryKey: ['documents'] });
      queryClient.invalidateQueries({ queryKey: ['documents-status'] });
    },
    onError: (error: any) => {
      const message =
        error?.response?.data?.message || error?.message || 'Upload failed. Please try again.';
      toast.error(message);
    },
    onSettled: () => {
      setTimeout(() => {
        setUploading(false);
        setUploadProgress(0);
      }, 600);
    }
  });

  const validateFile = (file: File): boolean => {
    if (file.size > maxFileSize) {
      toast.error('File size must be less than 5MB');
      return false;
    }

    if (!Object.keys(acceptedTypes).includes(file.type)) {
      toast.error('Please upload a PDF, DOC, or DOCX file');
      return false;
    }

    return true;
  };

  const handleFileUpload = async (files: FileList, overrideType?: DocumentItem['type']) => {
    const file = files[0];
    if (!file || !validateFile(file)) return;

    const targetType = overrideType ?? selectedType;
    if (!targetType) {
      toast.error('Please select a document type before uploading.');
      return;
    }

    setUploading(true);
    setUploadProgress(0);

    await uploadMutation.mutateAsync({ file, type: targetType });
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleFileUpload(files);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      handleFileUpload(files);
    }
  };

  const openFileDialog = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="card">
      <div className="card-header">
        <h3 className="card-title">Upload Documents</h3>
        <div className="text-sm text-gray-600">
          Supported formats: PDF, DOC, DOCX (Max 10MB)
        </div>
      </div>
      <div className="card-body">
        <div className="mb-4 flex flex-wrap items-center gap-3">
          <span className="text-sm font-medium text-gray-700">Document Type:</span>
          <div className="flex gap-2">
            {[
              { label: 'CV / Resume', value: 'cv' as DocumentItem['type'] },
              { label: 'Cover Letter', value: 'cover-letter' as DocumentItem['type'] },
              { label: 'Certificate', value: 'certificate' as DocumentItem['type'] }
            ].map(option => (
              <button
                key={option.value}
                type="button"
                onClick={() => setSelectedType(option.value)}
                className={`btn btn-sm ${
                  selectedType === option.value ? 'btn-primary' : 'btn-light'
                }`}
                disabled={uploading}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        {/* Upload Area */}
        <div
          className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
            isDragOver 
              ? 'border-primary bg-primary/5' 
              : 'border-gray-300 hover:border-gray-400'
          }`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          {uploading ? (
            <div className="space-y-4">
              <div className="w-16 h-16 mx-auto bg-primary/10 rounded-full flex items-center justify-center">
                <KeenIcon icon="file-up" className="text-2xl text-primary" />
              </div>
              <div>
                <h4 className="text-lg font-medium text-gray-900 mb-2">Uploading...</h4>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-primary h-2 rounded-full transition-all duration-300"
                    style={{ width: `${uploadProgress}%` }}
                  />
                </div>
                <p className="text-sm text-gray-600 mt-2">{uploadProgress}% complete</p>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="w-16 h-16 mx-auto bg-gray-100 rounded-full flex items-center justify-center">
                <KeenIcon icon="file-up" className="text-2xl text-gray-400" />
              </div>
              <div>
                <h4 className="text-lg font-medium text-gray-900 mb-2">
                  Drag & drop your document here
                </h4>
                <p className="text-gray-600 mb-4">
                  or click to browse files
                </p>
                <button
                  onClick={openFileDialog}
                  className="btn btn-primary"
                  disabled={uploading}
                >
                  <KeenIcon icon="folder-up" className="text-sm" />
                  Choose File
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Upload Types */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center p-4 border border-gray-200 rounded-lg hover:border-primary transition-colors">
            <KeenIcon icon="document" className="text-2xl text-blue-600 mb-2" />
            <h5 className="font-medium text-gray-900 mb-1">CV / Resume</h5>
            <p className="text-sm text-gray-600 mb-3">Upload your latest resume</p>
            <button
              onClick={openFileDialog}
              className="btn btn-sm btn-outline btn-primary"
              disabled={uploading}
            >
              Upload CV
            </button>
          </div>

          <div className="text-center p-4 border border-gray-200 rounded-lg hover:border-primary transition-colors">
            <KeenIcon icon="document" className="text-2xl text-green-600 mb-2" />
            <h5 className="font-medium text-gray-900 mb-1">Cover Letter</h5>
            <p className="text-sm text-gray-600 mb-3">Upload your cover letter</p>
            <button
              onClick={openFileDialog}
              className="btn btn-sm btn-outline btn-primary"
              disabled={uploading}
            >
              Upload Letter
            </button>
          </div>

          <div className="text-center p-4 border border-gray-200 rounded-lg hover:border-primary transition-colors">
            <KeenIcon icon="award" className="text-2xl text-warning mb-2" />
            <h5 className="font-medium text-gray-900 mb-1">Certificates</h5>
            <p className="text-sm text-gray-600 mb-3">Upload certificates</p>
            <button
              onClick={openFileDialog}
              className="btn btn-sm btn-outline btn-primary"
              disabled={uploading}
            >
              Upload Cert
            </button>
          </div>
        </div>

        {/* Hidden File Input */}
        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,.doc,.docx"
          onChange={handleFileSelect}
          className="hidden"
        />
      </div>
    </div>
  );
};

export { DocumentUpload };
