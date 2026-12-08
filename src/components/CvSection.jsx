import { useCv, cvFileName } from '../hooks/useCv'
import ConfirmDeleteButton from './ConfirmDeleteButton'
import './CvSection.css'

export default function CvSection({ application, updateApplication }) {
  const { upload, download, remove, busy, error } = useCv(application, updateApplication)

  function handleFileChange(event) {
    const file = event.target.files[0]
    event.target.value = ''
    if (file) upload(file)
  }

  const fileInput = (
    <label className={`button-secondary cv-upload${busy ? ' cv-disabled' : ''}`}>
      {busy === 'uploading' ? 'Uploading...' : application.cv_path ? 'Replace' : 'Upload CV'}
      <input
        type="file"
        accept=".pdf,.doc,.docx"
        onChange={handleFileChange}
        disabled={!!busy}
        hidden
      />
    </label>
  )

  return (
    <section className="cv-section">
      <h2>CV for this application</h2>

      {application.cv_path ? (
        <div className="cv-row">
          <span className="cv-file">📄 {cvFileName(application.cv_path)}</span>
          <div className="cv-actions">
            <button className="button-primary" onClick={download} disabled={!!busy}>
              {busy === 'downloading' ? 'Preparing...' : 'Download'}
            </button>
            {fileInput}
            <ConfirmDeleteButton onConfirm={remove} label="Remove" />
          </div>
        </div>
      ) : (
        <div className="cv-row">
          <span className="cv-empty">No CV uploaded. PDF or Word, up to 5 MB.</span>
          {fileInput}
        </div>
      )}

      {error && <p className="form-error">{error}</p>}
    </section>
  )
}
