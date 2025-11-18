import { Link } from 'react-router-dom';
import { KeenIcon, Container } from '@/components';
import { DocumentUpload } from './components/DocumentUpload';
import { DocumentList } from './components/DocumentList';
import { DocumentStatus } from './components/DocumentStatus';

const DocumentsPage = () => {
  return (
    <Container>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Documents</h1>
          <nav className="flex items-center gap-2 mt-2">
            <Link to="/" className="text-sm text-gray-500 hover:text-primary">
              Home
            </Link>
            <KeenIcon icon="right" className="text-xs text-gray-400" />
            <span className="text-sm text-gray-900">Documents</span>
          </nav>
        </div>
        
        <div className="flex items-center gap-3">
          {/* Export Button */}
          <button className="btn btn-sm btn-outline">
            <KeenIcon icon="file-down" className="text-sm" />
            Export
          </button>
        </div>
      </div>

      {/* Quick Status Indicators */}
      <div className="mb-6">
        <DocumentStatus />
      </div>

      {/* Main Content */}
      <div className="space-y-6">
        <DocumentUpload />
        <DocumentList />
      </div>
    </Container>
  );
};

export { DocumentsPage };
