// import React, { useState, useCallback } from 'react';
// import { useDropzone } from "react-dropzone";
// import axios from 'axios';
// import './App.css';

// export default function FrontPage() {
//   const [file, setFile] = useState('');
//   const [result, setResult] = useState(null);
//   const [loading, setLoading] = useState(false);

//   const handleUpload = async () => {
//     if (!file) return;
//     setLoading(true);
//     const formData = new FormData();
//     formData.append('file', file);

//     try {
//       const res = await axios.post('http://localhost:5000/analyze', formData);
//       setResult(res.data);
//     } catch (err) {
//       alert('Error analyzing content');
//     } finally {
//       setLoading(false);
//     }
//   };


//   return (
//     <div className="container">
//       <h1>Social Media Content Analyzer</h1>

//       <p>Click here to Upload</p>
//       <input type="file" accept='.pdf, .png, .jpg, .jpeg' onChange={(e) => setFile(e.target.files[0])} placeholder='enter file' /> 
//       <br />
//       <button onClick={handleUpload} disabled={loading}>
//         {loading ? 'Analyzing...' : 'Upload & Analyze'}
//       </button>

//       {result && (
//         <div className="results">
//           <h2>🧠 Analysis</h2>
//           <p><strong>Sentiment:</strong> {result.sentiment}</p>
//           <p><strong>Language:</strong> {result.language}</p>
//           <p><strong>Hashtags:</strong> {result.hashtags.join(', ') || 'None'}</p>
//           <p><strong>Mentions:</strong> {result.mentions.join(', ') || 'None'}</p>
//           <p><strong>Top Keywords:</strong> {result.top_keywords.map(k => k[0]).join(', ')}</p>
//           <h3>💡 Engagement Suggestions</h3>
//           <ul>
//             {result.suggestions.map((s, i) => <li key={i}>{s}</li>)}
//           </ul>
//         </div>
//       )}
//     </div>
//   );
// }



import React, { useState } from 'react';
import axios from 'axios';
import "./Style.css"

export default function FrontPage() {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleUpload = async () => {
    if (!file) return;
    setLoading(true);
    const formData = new FormData();
    formData.append('file', file);

    try {
      const res = await axios.post('http://localhost:5000/analyze', formData);
      setResult(res.data);
    } catch (err) {
      alert('Error analyzing content');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="head">
        <h1 className='heading'>📊 Social Media Content Analyzer</h1>
        <input type="file" accept='' onChange={(e) => setFile(e.target.files[0])} />
        <button onClick={handleUpload} disabled={loading}>
          <span className="glyphicon glyphicon-upload"></span>
          {loading ? 'Analyzing...' : 'Upload & Analyze'}
        </button>
      </div>

      {result && (
        <div className="results">
          <h2>🧠 Analysis</h2>
          <p><strong>Sentiment:</strong> {result.sentiment}</p>
          <p><strong>Language:</strong> {result.language}</p>
          <p><strong>Hashtags:</strong> {result.hashtags.join(', ') || 'None'}</p>
          <p><strong>Mentions:</strong> {result.mentions.join(', ') || 'None'}</p>
          <p><strong>Top Keywords:</strong> {result.top_keywords.map(k => k[0]).join(', ')}</p>
          <h3>💡 Engagement Suggestions</h3>
          <ul>
            {result.suggestions.map((s, i) => <li key={i}>{s}</li>)}
          </ul>
        </div>
      )}
    </div>
  );
}

