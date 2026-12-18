import { useState, type ChangeEvent } from 'react'
import { useForm, type Path, type UseFormRegister } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { toast } from 'sonner'
import { LuImage, LuUpload } from 'react-icons/lu'
import { reportSchema, type ReportFormValues } from '../schemas/reportSchema'

interface ReportFieldProps {
  label: string
  name: Path<ReportFormValues>
  placeholder: string
  register: UseFormRegister<ReportFormValues>
  error?: string
  type?: 'text' | 'email' | 'tel'
  required?: boolean
}

function ReportField({
  label,
  name,
  placeholder,
  register,
  error,
  type = 'text',
  required = false,
}: ReportFieldProps) {
  return (
    <label className="report-field">
      <span>
        {label}
        {required && <span aria-hidden="true"> *</span>}
      </span>
      <input
        type={type}
        placeholder={placeholder}
        required={required}
        {...register(name)}
      />
      {error && <small>{error}</small>}
    </label>
  )
}

export function QuickReportPage() {
  const [submitting, setSubmitting] = useState(false)
  const [selectedFiles, setSelectedFiles] = useState<string[]>([])
  const [evidenceError, setEvidenceError] = useState('')
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ReportFormValues>({
    resolver: zodResolver(reportSchema),
    defaultValues: {
      reporterFirstName: '',
      reporterLastName: '',
      reporterPhone: '',
      relationship: '',
      victimFirstName: '',
      victimLastName: '',
      victimPhone: '',
      victimEmail: '',
      accountType: '',
      victimBank: '',
      fraudType: '',
      location: '',
      bankName: '',
      accountNumber: '',
      transactionReference: '',
      note: '',
    },
  })

  const submit = async (_values: ReportFormValues) => {
    setSubmitting(true)
    await new Promise((resolve) => window.setTimeout(resolve, 500))
    setSubmitting(false)
    toast.success('Report details validated', {
      description: 'This frontend demo does not submit or store your report.',
    })
    reset()
    setSelectedFiles([])
    setEvidenceError('')
  }

  const checkFiles = (event: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.currentTarget.files ?? [])
    const valid = files.every((file) => (
      /\.(jpe?g|pdf)$/i.test(file.name) && file.size <= 10 * 1024 * 1024
    ))

    if (!valid) {
      event.currentTarget.value = ''
      setSelectedFiles([])
      setEvidenceError('Select JPG, JPEG, or PDF files no larger than 10MB each.')
      return
    }

    setEvidenceError('')
    setSelectedFiles(files.map((file) => file.name))
  }

  const reportField = (
    label: string,
    name: Path<ReportFormValues>,
    placeholder: string,
    error: string | undefined,
    type: ReportFieldProps['type'] = 'text',
    required = true,
  ) => (
    <ReportField
      label={label}
      name={name}
      placeholder={placeholder}
      register={register}
      error={error}
      type={type}
      required={required}
    />
  )

  return (
    <>
      <section className="report-intro">
        <p className="page-eyebrow">Report</p>
        <h1>Incident Report</h1>
        <p>Please provide the following information to report an incident.</p>
      </section>

      <form className="report-form" onSubmit={handleSubmit(submit)} noValidate>
        <section className="report-section">
          <h2>Reporter Information</h2>
          <div className="report-fields">
            {reportField('Firstname', 'reporterFirstName', 'Enter your first name', errors.reporterFirstName?.message)}
            {reportField('Lastname', 'reporterLastName', 'Enter your last name', errors.reporterLastName?.message)}
            {reportField('Phone number', 'reporterPhone', 'Enter your phone number', errors.reporterPhone?.message, 'tel')}
            {reportField('Relationship', 'relationship', 'Relationship with victim', errors.relationship?.message)}
          </div>
        </section>

        <section className="report-section report-section-muted">
          <h2>Victim Information</h2>
          <div className="report-fields">
            {reportField('Firstname', 'victimFirstName', "Enter victim's first name", errors.victimFirstName?.message)}
            {reportField('Lastname', 'victimLastName', "Enter victim's last name", errors.victimLastName?.message)}
            {reportField('Phone Number', 'victimPhone', "Enter victim's phone number", errors.victimPhone?.message, 'tel')}
            {reportField('Email Address', 'victimEmail', "Enter victim's email address", errors.victimEmail?.message, 'email')}
            {reportField('Account type', 'accountType', "Enter victim's account type", errors.accountType?.message)}
            {reportField('Bank Name', 'victimBank', "Enter victim's bank name", errors.victimBank?.message)}
          </div>
        </section>

        <section className="report-section">
          <h2>Incident Details</h2>
          <div className="report-fields">
            {reportField('Type of fraud', 'fraudType', 'Enter fraud type', errors.fraudType?.message)}
            {reportField('Location (optional)', 'location', 'Enter location', errors.location?.message, 'text', false)}
            {reportField('Bank Name', 'bankName', 'Enter bank name', errors.bankName?.message)}
            {reportField('Account Number', 'accountNumber', 'Enter account number', errors.accountNumber?.message)}
            {reportField('Transaction reference (optional)', 'transactionReference', 'Enter transaction reference', errors.transactionReference?.message, 'text', false)}
            {reportField('Note (optional)', 'note', 'Enter brief note of the incident', errors.note?.message, 'text', false)}
          </div>

          <label className="report-upload">
            <input
              type="file"
              accept=".jpg,.jpeg,.pdf"
              multiple
              onChange={checkFiles}
              aria-label="Upload files"
            />
            <span className="upload-icon"><LuImage aria-hidden="true" /></span>
            <span>
              <strong><LuUpload aria-hidden="true" /> Click here to upload files</strong>
              <small>File formats: .jpg, .jpeg, .pdf | Max size: 10MB each</small>
              {selectedFiles.length > 0 && (
                <small className="selected-files">{selectedFiles.join(', ')}</small>
              )}
            </span>
          </label>
          {evidenceError && <p className="report-error">{evidenceError}</p>}
        </section>

        <div className="report-submit">
          <button type="submit" className="button button-primary" disabled={submitting}>
            {submitting ? 'Submitting...' : 'Submit Report'}
          </button>
        </div>
      </form>
    </>
  )
}
