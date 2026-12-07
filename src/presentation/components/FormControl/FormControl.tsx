import './FormControl.css'
import React from 'react'

const FormControl: React.FC<React.PropsWithChildren<{ label: string }>> =
  ({ label, children }) => (
    <label className="form-control">
      {label}
      {children}
    </label>
  )

export default FormControl
