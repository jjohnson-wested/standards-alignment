import * as XLSX from 'xlsx';

function ResultsDisplay({ results }) {
  const downloadExcel = () => {
    const ws = XLSX.utils.json_to_sheet(results);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Matches');
    XLSX.write(wb, 'xlsx', 'standard_alignment_matches.xlsx');
  };

  if (results.length === 0) return null;

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Results</h2>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-blue-600 text-white">
              <th className="p-2">State</th>
              <th className="p-2">State Grade</th>
              <th className="p-2">State Domain</th>
              <th className="p-2">State Standard Code</th>
              <th className="p-2">State Standard Text</th>
              <th className="p-2">CCSS Standard Text</th>
              <th className="p-2">CCSS Standard Code</th>
              <th className="p-2">CCSS Domain</th>
              <th className="p-2">CCSS Grade Level</th>
              <th className="p-2">Notes</th>
              <th className="p-2">Explanation</th>
              <th className="p-2">Match Rating</th>
              <th className="p-2">Textual Match Rating</th>
            </tr>
          </thead>
          <tbody>
            {results.map((result, index) => (
              <tr key={index} className="border-b even:bg-gray-50">
                <td className="p-2">{result.State}</td>
                <td className="p-2">{result['State Grade']}</td>
                <td className="p-2">{result['State Domain']}</td>
                <td className="p-2">{result['State Standard Code']}</td>
                <td className="p-2">{result['StandardText.x']}</td>
                <td className="p-2">{result['StandardText.y']}</td>
                <td className="p-2">{result['Standard Code']}</td>
                <td className="p-2">{result.Domain}</td>
                <td className="p-2">{result['Grade Level']}</td>
                <td className="p-2">{result.notes}</td>
                <td className="p-2">{result.explanation}</td>
                <td className="p-2">{result.match_rating}</td>
                <td className="p-2">{result.match_ratingtext}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <button
        onClick={downloadExcel}
        className="mt-4 bg-blue-600 text-white p-2 rounded hover:bg-blue-700"
      >
        Download Results as Excel
      </button>
    </div>
  );
}

export default ResultsDisplay;