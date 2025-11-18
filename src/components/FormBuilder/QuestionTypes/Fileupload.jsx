// src/components/FormBuilder/QuestionTypes/FileUpload.jsx
import React from 'react';

/**
 * FileUpload Component for rendering a file input field in a form.
 * This component is used within the FormViewer to allow users to upload files.
 *
 * @param {object} props - The component props.
 * @param {object} props.field - The field definition object (e.g., { label: "Upload Photo", type: "file" }).
 * @param {function} props.onChange - Callback function when a file is selected (receives File object).
 * @param {boolean} props.disabled - If true, the input field will be disabled.
 * @param {React.Ref} props.fileInputRef - A ref to the underlying native file input element,
 * used by the parent component (FormViewer) to reset the input value.
 */
function FileUpload({ field, onChange, disabled, fileInputRef }) {
  return (
    <input
      type="file" // Essential for file selection
      // The onChange handler passes the first selected file object up to the parent component.
      onChange={(e) => onChange(e.target.files[0])}
      className="block w-full text-sm text-gray-700 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100"
      required // Assuming file upload is a required field for this context
      disabled={disabled} // Disable input during form submission or if explicitly disabled
      ref={fileInputRef} // Assign the ref provided by the parent (FormViewer)
    />
  );
}

export default FileUpload;