import { useState } from 'react';

function FileUpload({ onSubmit, loading }) {
  const [file, setFile] = useState(null);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!file) {
      alert('Please select a file');
      return;
    }
    onSubmit(file);
  };

  return (
    <div className="mb-8">
      <h2 className="text-xl font-semibold mb-4">Upload CSV</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="file"
          accept=".xlsx,.xls"
          onChange={handleFileChange}
          className="mb-4"
        />
        <button
          type="submit"
          disabled={loading || !file}
          className="bg-green-600 text-white p-2 rounded hover:bg-green-700 disabled:bg-gray-400"
        >
          {loading ? 'Processing...' : 'Process File'}
        </button>
      </form>
    </div>
  );
}

export default FileUpload;