import { useState } from 'react';

function InputForm({ onSubmit, loading }) {
  const [formData, setFormData] = useState({
    State: '',
    Grade: '',
    Domain: '',
    Code: '',
    Text: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="mb-8">
      <h2 className="text-xl font-semibold mb-4">Enter a Single Standard</h2>
      <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4">
        <input
          type="text"
          name="State"
          value={formData.State}
          onChange={handleChange}
          placeholder="State (e.g., AK)"
          className="p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <input
          type="text"
          name="Grade"
          value={formData.Grade}
          onChange={handleChange}
          placeholder="Grade (e.g., K)"
          className="p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <input
          type="text"
          name="Domain"
          value={formData.Domain}
          onChange={handleChange}
          placeholder="Domain (e.g., Counting and Cardinality)"
          className="p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <input
          type="text"
          name="Code"
          value={formData.Code}
          onChange={handleChange}
          placeholder="Standard Code (e.g., K.CC.1)"
          className="p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <textarea
          name="Text"
          value={formData.Text}
          onChange={handleChange}
          placeholder="Standard Text"
          className="p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          rows="4"
        ></textarea>
        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 text-white p-2 rounded hover:bg-blue-700 disabled:bg-gray-400"
        >
          {loading ? 'Processing...' : 'Submit Standard'}
        </button>
      </form>
    </div>
  );
}

export default InputForm;