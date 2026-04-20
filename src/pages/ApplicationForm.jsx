import React, { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useApplications } from '../context/ApplicationContext';
import { toast } from 'react-toastify';
import Input from '../components/ui/Input';
import Select from '../components/ui/Select';
import Button from '../components/ui/Button';

const schema = yup.object({
  company: yup.string().required('Company name is required'),
  role: yup.string().required('Role title is required'),
  location: yup.string(),
  salary: yup.number().transform((value) => (isNaN(value) ? undefined : value)).nullable(),
  platform: yup.string(),
  status: yup.string().required('Status is required'),
  appliedDate: yup.string().required('Applied Date is required'),
  interviewDate: yup.string().nullable(),
  tags: yup.string(),
  notes: yup.string()
}).required();

const ApplicationForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { applications, addApplication, updateApplication } = useApplications();
  
  const isEditing = !!id;
  const existingApp = isEditing ? applications.find((a) => a.id === id) : null;

  const { register, handleSubmit, formState: { errors }, reset } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      status: 'Applied',
      appliedDate: new Date().toISOString().split('T')[0],
      isBookmarked: false,
    }
  });

  useEffect(() => {
    if (isEditing && existingApp) {
      reset({
        ...existingApp,
        tags: existingApp.tags ? existingApp.tags.join(', ') : ''
      });
    } else if (isEditing && !existingApp) {
      toast.error('Application not found');
      navigate('/applications');
    }
  }, [isEditing, existingApp, reset, navigate]);

  const onSubmit = (data) => {
    const formattedData = {
      ...data,
      tags: data.tags ? data.tags.split(',').map(tag => tag.trim()).filter(Boolean) : []
    };

    if (isEditing) {
      updateApplication(id, formattedData);
      toast.success('Application updated successfully');
      navigate('/dashboard');
    } else {
      addApplication(formattedData);
      toast.success('Application added successfully');
      navigate('/applications');
    }
  };

  return (
    <div className="max-w-4xl mx-auto w-full">
      <div className="mb-6 pb-4 border-b border-slate-700">
        <h2 className="text-2xl font-bold text-slate-200">{isEditing ? 'Edit Application' : 'Add New Application'}</h2>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="bg-slate-800 rounded-xl border border-slate-700 p-6 shadow-sm flex flex-col gap-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Input 
            label="Company Name *" 
            placeholder="e.g. Google" 
            {...register('company')} 
            error={errors.company?.message}
          />

          <Input 
            label="Role *" 
            placeholder="e.g. Frontend Engineer" 
            {...register('role')} 
            error={errors.role?.message}
          />

          <Input 
            label="Location" 
            placeholder="e.g. Remote, NYC" 
            {...register('location')} 
            error={errors.location?.message}
          />

          <Input 
            label="Salary" 
            type="number"
            placeholder="e.g. 120000" 
            {...register('salary')} 
            error={errors.salary?.message}
          />

          <Input 
            label="Platform" 
            placeholder="e.g. LinkedIn, Indeed" 
            {...register('platform')} 
            error={errors.platform?.message}
          />

          <Select 
            label="Status *" 
            {...register('status')} 
            error={errors.status?.message}
            options={[
              { label: 'Applied', value: 'Applied' },
              { label: 'Interview', value: 'Interview' },
              { label: 'Offer', value: 'Offer' },
              { label: 'Rejected', value: 'Rejected' }
            ]}
          />

          <Input 
            label="Date Applied *" 
            type="date"
            {...register('appliedDate')} 
            error={errors.appliedDate?.message}
          />

          <Input 
            label="Interview Date" 
            type="date"
            {...register('interviewDate')} 
            error={errors.interviewDate?.message}
          />
          <Input 
            label="Tags (Comma separated)" 
            placeholder="e.g. Remote, Dream Job, Referral" 
            {...register('tags')} 
            error={errors.tags?.message}
          />
        </div>

        <div className="col-span-1 md:col-span-2">
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-slate-300">Notes</label>
            <textarea 
              className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-lg text-slate-200 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors resize-y min-h-[100px]" 
              placeholder="Any additional notes about the interview, contacts, etc."
              rows="4"
              {...register('notes')}
            ></textarea>
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 pt-4 mt-2 border-t border-slate-700">
          <Button type="button" variant="secondary" onClick={() => navigate(-1)}>
            Cancel
          </Button>
          <Button type="submit" variant="primary">
            {isEditing ? 'Save Changes' : 'Add Application'}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default ApplicationForm;
