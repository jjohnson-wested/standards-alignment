import { useState } from 'react';
import axios from 'axios';
import InputForm from './components/InputForm';
import FileUpload from './components/FileUpload';
import ResultsDisplay from './components/ResultsDisplay';
import './App.css';

function App() {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const callPromptFlow = async (rowData) => {
    try {
      const response = await axios.post(
        'YOUR_PROMPT_FLOW_ENDPOINT_URL', // Replace with your Azure Prompt Flow endpoint URL
        { row_data: rowData },
        {
          headers: {
            'Authorization': 'Bearer YOUR_API_KEY', // Replace with your API key
            'Content-Type': 'application/json',
          },
        }
      );
      return response.data;
    } catch (err) {
      throw new Error('Error calling Prompt Flow: ' + err.message);
    }
  };

  const handleSubmit = async (formData) => {
    setLoading(true);
    setError('');
    try {
      const result = await callPromptFlow(formData);
      setResults([result]);
    } catch (err) {
      setError(err.message);
    }
    setLoading(false);
  };

  const handleFileSubmit = async (file) => {
    setLoading(true);
    setError('');
    try {
      const reader = new FileReader();
      reader.onload = async (e) => {
        const data = new Uint8Array(e.target.result);
        const workbook = XLSX.read(data, { type: 'array' });
        const sheet = workbook.Sheets[workbook.SheetNames[0]];
        const jsonData = XLSX.utils.sheet_to_json(sheet);

        const batchResults = [];
        for (const row of jsonData) {
          try {
            const result = await callPromptFlow(row);
            batchResults.push(result);
          } catch (err) {
            console.error('Error processing row:', row, err);
          }
        }
        setResults(batchResults);
        setLoading(false);
      };
      reader.readAsArrayBuffer(file);
    } catch (err) {
      setError('Error processing file: ' + err.message);
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold text-center text-blue-600 mb-6">Standard Alignment</h1>
      <div className="max-w-md mx-auto">
        {error && (
          <div className="mb-4 p-4 bg-red-100 text-red-700 rounded">{error}</div>
        )}
        <InputForm onSubmit={handleSubmit} loading={loading} />
        <FileUpload onSubmit={handleFileSubmit} loading={loading} />
        <ResultsDisplay results={results} />
      </div>
    </div>
  );
}

export default App;