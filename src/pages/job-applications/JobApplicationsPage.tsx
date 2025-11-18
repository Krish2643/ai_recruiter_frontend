import { useState } from 'react';
import { Link } from 'react-router-dom';
import { KeenIcon, Container } from '@/components';
import { JobApplicationsList } from './components/JobApplicationsList';
import { StatusPipeline } from './components/StatusPipeline';
import { AddJobApplicationModal } from './components/AddJobApplicationModal';

const JobApplicationsPage = () => {
  const [viewMode, setViewMode] = useState<'list' | 'pipeline'>('list');
  const [showAddModal, setShowAddModal] = useState(false);

  return (
    <Container>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Job Applications</h1>
          <nav className="flex items-center gap-2 mt-2">
            <Link to="/" className="text-sm text-gray-500 hover:text-primary">
              Home
            </Link>
            <KeenIcon icon="right" className="text-xs text-gray-400" />
            <span className="text-sm text-gray-900">Job Applications</span>
          </nav>
        </div>
        
        <div className="flex items-center gap-3">
          {/* View Toggle */}
          <div className="btn-group">
            <button
              onClick={() => setViewMode('list')}
              className={`btn btn-sm ${viewMode === 'list' ? 'btn-primary' : 'btn-light'}`}
            >
              <KeenIcon icon="menu" className="text-sm" />
              List
            </button>
            <button
              onClick={() => setViewMode('pipeline')}
              className={`btn btn-sm ${viewMode === 'pipeline' ? 'btn-primary' : 'btn-light'}`}
            >
              <KeenIcon icon="element-11" className="text-sm" />
              Pipeline
            </button>
          </div>
          
          {/* Add Button */}
          <button
            onClick={() => setShowAddModal(true)}
            className="btn btn-primary"
          >
            <KeenIcon icon="plus" className="text-sm" />
            Add Job Application
          </button>
        </div>
      </div>

      {/* Main Content */}
      {viewMode === 'list' ? (
        <JobApplicationsList />
      ) : (
        <StatusPipeline />
      )}

      {/* Add Job Application Modal */}
      {showAddModal && (
        <AddJobApplicationModal
          onClose={() => setShowAddModal(false)}
          onSave={() => setShowAddModal(false)}
        />
      )}
      
      {/* Debug info */}
      {process.env.NODE_ENV === 'development' && (
        <div className="fixed bottom-4 right-4 bg-black text-white p-2 rounded text-xs">
          showAddModal: {showAddModal.toString()}
        </div>
      )}
    </Container>
  );
};

export { JobApplicationsPage };
