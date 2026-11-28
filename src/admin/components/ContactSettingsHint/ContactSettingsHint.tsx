import React from 'react'
import { FiInfo } from 'react-icons/fi'

export const ContactSettingsHint: React.FC = () => {
  return (
    <div style={{
      padding: '1rem',
      backgroundColor: 'var(--theme-elevation-50, #f8fafc)',
      border: '1px solid var(--theme-elevation-150, #e2e8f0)',
      borderRadius: '8px',
      display: 'flex',
      gap: '0.75rem',
      alignItems: 'flex-start',
      marginTop: '1rem'
    }}>
      <FiInfo style={{ color: '#3b82f6', marginTop: '2px', fontSize: '1.2rem' }} />
      <div>
        <h4 style={{ margin: '0 0 0.5rem 0', color: 'var(--theme-text, #0f172a)' }}>Contact Information</h4>
        <p style={{ margin: 0, color: 'var(--theme-elevation-500, #64748b)', fontSize: '0.875rem', lineHeight: 1.5 }}>
          The contact details (Phone, Email, Address, Website) shown on this page are managed globally. 
          <br /><br />
          To update them, please navigate to <strong>Globals &gt; Site Settings</strong> in the left sidebar.
        </p>
      </div>
    </div>
  )
}
