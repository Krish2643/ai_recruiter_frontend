import { useMemo, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from 'react-query';
import { toast } from 'sonner';

import { KeenIcon } from '@/components';
import {
  deleteDocument,
  DocumentQueryParams,
  downloadDocument,
  fetchDocuments
} from '@/api/documents';
import { DocumentItem } from '@/api/types';

const DocumentList = () => {
  const queryClient = useQueryClient();
  const [queryParams, setQueryParams] = useState<DocumentQueryParams>({
    type: 'all',
    page: 1,
    limit: 10
  });

  const { data, isLoading, isFetching } = useQuery({
    queryKey: ['documents', queryParams],
    queryFn: () => fetchDocuments(queryParams),
    keepPreviousData: true
  });

  const documents = data?.documents ?? [];
  const pagination = data?.pagination;

  const getDocumentIcon = (type: string) => {
    switch (type) {
      case 'cv': return 'document';
      case 'cover-letter': return 'document';
      case 'certificate': return 'award';
      default: return 'document';
    }
  };

  const getDocumentColor = (type: string) => {
    switch (type) {
      case 'cv': return 'text-blue-600 bg-blue-50';
      case 'cover-letter': return 'text-green-600 bg-green-50';
      case 'certificate': return 'text-warning bg-warning-light';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'cv': return 'CV / Resume';
      case 'cover-letter': return 'Cover Letter';
      case 'certificate': return 'Certificate';
      default: return 'Document';
    }
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const deleteMutation = useMutation(deleteDocument, {
    onSuccess: () => {
      toast.success('Document deleted successfully');
      queryClient.invalidateQueries({ queryKey: ['documents'] });
      queryClient.invalidateQueries({ queryKey: ['documents-status'] });
    },
    onError: (error: any) => {
      const message = error?.response?.data?.message || error?.message || 'Failed to delete document.';
      toast.error(message);
    }
  });

  const handlePreview = (document: DocumentItem) => {
    if (document.url) {
      window.open(document.url, '_blank', 'noopener,noreferrer');
      return;
    }
    toast.info('Preview is not available for this document.');
  };

  const downloadMutation = useMutation(downloadDocument, {
    onSuccess: (blob, documentId) => {
      const target = documents.find(doc => doc.id === documentId);
      if (!target) return;
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = target.fileName;
      link.click();
      URL.revokeObjectURL(url);
      toast.success(`Downloading ${target.name}`);
    },
    onError: () => {
      toast.error('Failed to download document.');
    }
  });

  const handleDownload = (document: DocumentItem) => {
    downloadMutation.mutate(document.id);
  };

  const handleDelete = (document: DocumentItem) => {
    if (!confirm(`Are you sure you want to delete "${document.name}"?`)) {
      return;
    }
    deleteMutation.mutate(document.id);
  };

  if (isLoading && !data) {
    return (
      <div className="card">
        <div className="card-body text-center py-12">
          <div className="spinner-border text-primary" role="status" />
          <h3 className="text-lg font-medium text-gray-900 my-2">Loading documents...</h3>
        </div>
      </div>
    );
  }

  if (documents.length === 0) {
    return (
      <div className="card">
        <div className="card-body text-center py-12">
          <KeenIcon icon="document" className="text-6xl text-gray-300 mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No documents uploaded yet</h3>
          <p className="text-gray-500 mb-4">Start by uploading your CV and other documents.</p>
          <button className="btn btn-primary">
            <KeenIcon icon="file-up" className="text-sm" />
            Upload Documents
          </button>
        </div>
      </div>
    );
  }

  return (
      <div className="card">
        <div className="card-header">
          <div>
            <h3 className="card-title">Uploaded Documents</h3>
            <div className="text-sm text-gray-600">
              {documents.length} document{documents.length !== 1 ? 's' : ''} uploaded
            </div>
          </div>
          <div className="flex items-center gap-2">
            <label className="text-sm text-gray-600">Filter:</label>
            <select
              className="form-select form-select-sm w-36"
              value={queryParams.type ?? 'all'}
              onChange={event =>
                setQueryParams(prev => ({
                  ...prev,
                  type: event.target.value as DocumentQueryParams['type'],
                  page: 1
                }))
              }
            >
              <option value="all">All</option>
              <option value="cv">CV / Resume</option>
              <option value="cover-letter">Cover Letters</option>
              <option value="certificate">Certificates</option>
            </select>
          </div>
        </div>
        <div className="card-body p-0">
        <div className="divide-y divide-gray-200">
            {documents.map((document) => (
            <div key={document.id} className="p-6 hover:bg-gray-50 transition-colors">
              <div className="flex items-center gap-4">
                {/* Document Icon */}
                <div className={`p-3 rounded-lg ${getDocumentColor(document.type)}`}>
                  <KeenIcon icon={getDocumentIcon(document.type)} className="text-lg" />
                </div>

                {/* Document Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="text-sm font-medium text-gray-900 truncate">
                      {document.name}
                    </h4>
                    <span className="badge badge-sm badge-light">
                      {getTypeLabel(document.type)}
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-4 text-xs text-gray-500">
                    <span>{document.fileName}</span>
                    <span>•</span>
                    <span>{formatFileSize(document.size)}</span>
                    <span>•</span>
                    <span>{new Date(document.uploadDate).toLocaleDateString()}</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handlePreview(document)}
                    className="btn btn-sm btn-light"
                    title="Preview"
                  >
                    <KeenIcon icon="eye" className="text-sm" />
                  </button>
                  <button
                    onClick={() => handleDownload(document)}
                    className="btn btn-sm btn-light"
                    title="Download"
                  >
                    <KeenIcon icon="file-down" className="text-sm" />
                  </button>
                  <button
                    onClick={() => handleDelete(document)}
                    className="btn btn-sm btn-light text-danger"
                    title="Delete"
                  >
                    <KeenIcon icon="trash" className="text-sm" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {pagination && (
        <div className="card-footer flex items-center justify-between text-sm text-gray-600">
          <span>
            Page {pagination.page} of {pagination.totalPages}
          </span>
          <div className="flex gap-2">
            <button
              className="btn btn-sm btn-light"
              disabled={pagination.page <= 1 || isFetching}
              onClick={() =>
                setQueryParams(prev => ({
                  ...prev,
                  page: Math.max(1, (prev.page ?? 1) - 1)
                }))
              }
            >
              Previous
            </button>
            <button
              className="btn btn-sm btn-light"
              disabled={
                !pagination.totalPages ||
                pagination.page >= pagination.totalPages ||
                isFetching
              }
              onClick={() =>
                setQueryParams(prev => ({
                  ...prev,
                  page: Math.min(pagination.totalPages, (prev.page ?? 1) + 1)
                }))
              }
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export { DocumentList };
