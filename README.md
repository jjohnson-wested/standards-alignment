Standard Alignment App

Overview

A React app for aligning state standards to Common Core Math Standards using an Azure Prompt Flow. It supports single standard input via a form and batch processing via CSV upload, displaying results in a table and allowing Excel export.

Setup





Install Node.js: Ensure Node.js (v16 or later) is installed.



Install Dependencies:

npm install



Edit API Details:





Open src/App.jsx.



Replace YOUR_PROMPT_FLOW_ENDPOINT_URL with your Azure Prompt Flow endpoint URL (e.g., https://<your-endpoint>.azure-api.net/flow/run).



Replace YOUR_API_KEY with your Azure API key.



Run the App:

npm run dev





Open http://localhost:5173 (or port shown) in your browser.



Build for Production:

npm run build





Serve the dist/ folder (e.g., via npm run preview or deploy to Vercel/Netlify).

Usage





Single Standard: Fill out the form (State, Grade, Domain, Code, Text) and click "Submit Standard".



Batch Processing: Upload a CSV file (.csv) with columns for State, Grade, Domain, Code, Text, and click "Process File".



Download: Click "Download Results as CSV" to export results.

Notes





Ensure your Prompt Flow expects input as { row_data: { State, Grade, Domain, Code, Text } } and returns a JSON object with fields: State, State Grade, State Domain, State Standard Code, StandardText.x, StandardText.y, Standard Code, Domain, Grade Level, notes, explanation, match_rating, match_ratingtext.



Uses Tailwind CSS for styling and XLSX for Excel handling.



Test with a small CSV file to verify API integration.



For large files, consider adding a progress bar (future enhancement).