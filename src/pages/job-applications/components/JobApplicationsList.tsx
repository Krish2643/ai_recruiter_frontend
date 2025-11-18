import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ColumnDef, Column, RowSelectionState } from '@tanstack/react-table';
import { useMutation, useQuery, useQueryClient } from 'react-query';
import { toast } from 'sonner';

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import {
  DataGrid,
  DataGridColumnHeader,
  DataGridRowSelect,
  DataGridRowSelectAll,
  DataGridColumnVisibility,
  KeenIcon
} from '@/components';
import { EditJobApplicationModal } from './EditJobApplicationModal';
import {
  bulkDeleteJobApplications,
  deleteJobApplication,
  fetchJobApplications,
  JobApplicationsQueryParams
} from '@/api/job-applications';
import { JobApplication } from '@/api/types';

interface IColumnFilterProps<TData, TValue> {
  column: Column<TData, TValue>;
}

const JobApplicationsList = () => {
  const queryClient = useQueryClient();
  const [editingApplication, setEditingApplication] = useState<JobApplication | null>(null);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [searchInput, setSearchInput] = useState('');
  const [queryParams, setQueryParams] = useState<JobApplicationsQueryParams>({
    status: 'all',
    search: '',
    page: 1,
    limit: 10,
    sortBy: 'date',
    sortOrder: 'desc'
  });

  useEffect(() => {
    const handler = setTimeout(() => {
      setQueryParams(prev => ({ ...prev, search: searchInput.trim(), page: 1 }));
    }, 400);

    return () => clearTimeout(handler);
  }, [searchInput]);

  const { data, isLoading, isFetching } = useQuery({
    queryKey: ['job-applications', queryParams],
    queryFn: () => fetchJobApplications(queryParams),
    keepPreviousData: true
  });

  const applications = data?.applications ?? [];
  const pagination = data?.pagination;
  const totalCount = pagination?.total ?? applications.length;

  const deleteMutation = useMutation(deleteJobApplication, {
    onSuccess: () => {
      toast.success('Application deleted successfully');
      queryClient.invalidateQueries({ queryKey: ['job-applications'] });
      setSelectedIds([]);
    },
    onError: (error: any) => {
      const message = error?.response?.data?.message || error?.message || 'Failed to delete application.';
      toast.error(message);
    }
  });

  const bulkDeleteMutation = useMutation(bulkDeleteJobApplications, {
    onSuccess: () => {
      toast.success('Selected applications deleted successfully');
      queryClient.invalidateQueries({ queryKey: ['job-applications'] });
      setSelectedIds([]);
    },
    onError: (error: any) => {
      const message = error?.response?.data?.message || error?.message || 'Failed to delete selected applications.';
      toast.error(message);
    }
  });

  const handleDelete = useCallback(
    (id: string) => {
      if (deleteMutation.isLoading) return;
      if (!confirm('Are you sure you want to delete this application?')) {
        return;
      }
      deleteMutation.mutate(id);
    },
    [deleteMutation]
  );

  const handleBulkDelete = useCallback(() => {
    if (!selectedIds.length || bulkDeleteMutation.isLoading) {
      return;
    }
    if (!confirm(`Delete ${selectedIds.length} selected applications?`)) {
      return;
    }
    bulkDeleteMutation.mutate(selectedIds);
  }, [selectedIds, bulkDeleteMutation]);

  const ColumnInputFilter = <TData, TValue>({ column }: IColumnFilterProps<TData, TValue>) => {
    return (
      <Input
        placeholder="Filter..."
        value={(column.getFilterValue() as string) ?? ''}
        onChange={(event) => column.setFilterValue(event.target.value)}
        className="h-9 w-full max-w-40"
      />
    );
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Applied': return 'badge-light';
      case 'Interview': return 'badge-warning';
      case 'Offer': return 'badge-success';
      case 'Rejected': return 'badge-danger';
      default: return 'badge-light';
    }
  };

  const columns = useMemo<ColumnDef<JobApplication>[]>(
    () => [
      {
        accessorKey: 'id',
        header: () => <DataGridRowSelectAll />,
        cell: ({ row }) => <DataGridRowSelect row={row} />,
        enableSorting: false,
        enableHiding: false,
        meta: {
          headerClassName: 'w-0'
        }
      },
      {
        accessorFn: (row: JobApplication) => row.jobTitle,
        id: 'job',
        header: ({ column }) => <DataGridColumnHeader title="Job Position" filter={<ColumnInputFilter column={column}/>} column={column} />,  
        enableSorting: true,
        cell: ({ row }) => {
          return (
            <div className="flex items-center gap-2.5">
              <div className="flex flex-col">
                <Link to="#" className="text-sm font-medium text-gray-900 hover:text-primary-active mb-px">
                  {row.original.jobTitle}
                </Link>
                <span className="text-2sm text-gray-700 font-normal">
                  {row.original.location}
                </span> 
              </div>
            </div>
          );
        },
        meta: {
          headerClassName: 'min-w-[250px]',
          cellClassName: 'text-gray-800 font-normal',
        }
      },
      {
        accessorFn: (row) => row.companyName,
        id: 'company',
        header: ({ column }) => <DataGridColumnHeader title="Company" filter={<ColumnInputFilter column={column}/>} column={column}/>,   
        enableSorting: true,
        cell: (info) => {
          return (
            <div className="text-gray-800 font-normal">
              {info.row.original.companyName}
            </div>
          );
        }, 
        meta: {
          headerClassName: 'min-w-[175px]' 
        }
      },
      {
        accessorFn: (row) => row.applicationDate,
        id: 'date',
        header: ({ column }) => <DataGridColumnHeader title="Applied Date" column={column}/>,   
        enableSorting: true,
        cell: (info) => {
          return new Date(info.row.original.applicationDate).toLocaleDateString();
        },
        meta: {
          headerClassName: 'min-w-[150px]',
          cellClassName: 'font-normal text-gray-800'
        }
      },
      {
        accessorFn: (row) => row.status,
        id: 'status',
        header: ({ column }) => <DataGridColumnHeader title="Status" column={column}/>,    
        enableSorting: true,
        cell: (info) => (
          <span className={`badge ${getStatusColor(info.row.original.status)}`}>
            {info.row.original.status}
          </span>
        ),
        meta: {
          headerClassName: 'w-[150px]',
          cellClassName: 'text-gray-700 font-normal'
        } 
      },
      {
        accessorFn: (row) => row.salary,
        id: 'salary',
        header: ({ column }) => <DataGridColumnHeader title="Salary" column={column}/>,   
        enableSorting: true,
        cell: (info) => {
          return info.row.original.salary || '-';
        },
        meta: {
          headerClassName: 'min-w-[150px]',
          cellClassName: 'font-normal text-gray-800'
        }
      },
      {
        accessorFn: (row) => row.notes,
        id: 'notes',
        header: ({ column }) => <DataGridColumnHeader title="Notes" column={column}/>,   
        enableSorting: false,
        cell: (info) => {
          const notes = info.row.original.notes;
          return (
            <div className="text-gray-600 max-w-xs truncate">
              {notes || '-'}
            </div>
          );
        },
        meta: {
          headerClassName: 'min-w-[200px]',
          cellClassName: 'font-normal text-gray-800'
        }
      },
      {
        id: 'actions',
        header: () => '',
        enableSorting: false,
        cell: ({ row }) => {                    
          return (
            <div className="flex items-center gap-2">
              <button 
                onClick={() => setEditingApplication(row.original)}
                className="btn btn-sm btn-icon btn-clear btn-light"
                title="Edit"
              >
                <KeenIcon icon="pencil" />
              </button>
              <button 
                onClick={() => handleDelete(row.original.id)}
                className="btn btn-sm btn-icon btn-clear btn-light text-danger"
                title="Delete"
              >
                <KeenIcon icon="trash" />
              </button>
            </div>
          );
        },
        meta: {
          headerClassName: 'w-[120px]'
        }
      }
    ],
    [handleDelete]
  );

  const handleRowSelection = (state: RowSelectionState) => {
    const selectedRowIds = Object.keys(state);
    setSelectedIds(selectedRowIds);

    if (selectedRowIds.length > 0) {
      toast(`${selectedRowIds.length} applications selected`, {
        description: 'Use the bulk actions to manage selected items.'
      });
    }
  };

  const sortValue = useMemo(() => {
    if (queryParams.sortBy === 'company') return 'company';
    if (queryParams.sortBy === 'status') return 'status';
    return queryParams.sortOrder === 'asc' ? 'oldest' : 'latest';
  }, [queryParams.sortBy, queryParams.sortOrder]);

  const handleSortChange = (value: string) => {
    switch (value) {
      case 'oldest':
        setQueryParams(prev => ({ ...prev, sortBy: 'date', sortOrder: 'asc', page: 1 }));
        break;
      case 'company':
        setQueryParams(prev => ({ ...prev, sortBy: 'company', sortOrder: 'asc', page: 1 }));
        break;
      case 'status':
        setQueryParams(prev => ({ ...prev, sortBy: 'status', sortOrder: 'asc', page: 1 }));
        break;
      default:
        setQueryParams(prev => ({ ...prev, sortBy: 'date', sortOrder: 'desc', page: 1 }));
    }
  };

  const Toolbar = () => {
    return (
      <div className="card-header flex-wrap gap-2 border-b-0 px-5">
        <h3 className="card-title font-medium text-sm">
          Showing {applications.length} of {totalCount} applications
        </h3>

        <div className="flex flex-wrap gap-2 lg:gap-5">
          <div className="flex">
            <label className="input input-sm">
              <KeenIcon icon="magnifier" />
              <input
                type="text"
                placeholder="Search applications"
                value={searchInput}
                onChange={event => setSearchInput(event.target.value)}
              />
            </label>
          </div>

          <div className="flex flex-wrap gap-2.5 items-center">
            <Select value={queryParams.status ?? 'all'} onValueChange={value => setQueryParams(prev => ({ ...prev, status: value as JobApplicationsQueryParams['status'], page: 1 }))}>
              <SelectTrigger className="w-32" size="sm">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent className="w-36">
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="Applied">Applied</SelectItem>
                <SelectItem value="Interview">Interview</SelectItem>
                <SelectItem value="Offer">Offer</SelectItem>
                <SelectItem value="Rejected">Rejected</SelectItem>
              </SelectContent>
            </Select>

            <Select value={sortValue} onValueChange={handleSortChange}>
              <SelectTrigger className="w-32" size="sm">
                <SelectValue placeholder="Sort" />
              </SelectTrigger>
              <SelectContent className="w-36">
                <SelectItem value="latest">Latest</SelectItem>
                <SelectItem value="oldest">Oldest</SelectItem>
                <SelectItem value="company">Company</SelectItem>
                <SelectItem value="status">Status</SelectItem>
              </SelectContent>
            </Select>

            {selectedIds.length > 0 && (
              <button
                className="btn btn-sm btn-danger"
                onClick={handleBulkDelete}
                disabled={bulkDeleteMutation.isLoading}
              >
                <KeenIcon icon="trash" className="text-sm" />
                Delete Selected ({selectedIds.length})
              </button>
            )}
          </div>
        </div>
      </div>
    );
  };

  if (isLoading && !data) {
    return (
      <div className="card">
        <div className="card-body py-12 text-center">
          <div className="spinner-border text-primary" role="status" />
          <p className="mt-4 text-sm text-gray-600">Loading applications...</p>
        </div>
      </div>
    );
  }

  if (applications.length === 0) {
    return (
      <div className="card">
        <div className="card-body text-center py-12">
          <KeenIcon icon="document" className="text-6xl text-gray-300 mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No applications yet</h3>
          <p className="text-gray-500 mb-4">Add your first job application to get started.</p>
          <button className="btn btn-primary">
            <KeenIcon icon="plus" className="text-sm" />
            Add Job Application
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <DataGrid 
        columns={columns} 
        data={applications} 
        rowSelection={true} 
        getRowId={row => row.id}
        onRowSelectionChange={handleRowSelection}
        pagination={{ size: 10 }}
        sorting={[{ id: 'date', desc: true }]} 
        toolbar={<Toolbar />}
        layout={{ card: true }}
      />

      {pagination && (
        <div className="flex items-center justify-between px-2">
          <span className="text-sm text-gray-600">
            Page {pagination.page} of {pagination.totalPages}
          </span>
          <div className="flex gap-2">
            <button
              className="btn btn-sm btn-light"
              disabled={pagination.page <= 1 || isFetching}
              onClick={() => setQueryParams(prev => ({ ...prev, page: Math.max(1, (prev.page ?? 1) - 1) }))}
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

      {/* Edit Modal */}
      {editingApplication && (
        <EditJobApplicationModal
          application={editingApplication}
          onClose={() => setEditingApplication(null)}
          onSave={() => {
            setEditingApplication(null);
            // Refresh the list
            window.location.reload();
          }}
        />
      )}
    </div>
  );
};

export { JobApplicationsList };
