import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Fish, Upload, AlertCircle, CheckCircle, MessageCircle } from 'lucide-react';
import './App.css';

const API_URL = 'http://localhost:5000';

function App() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [diseases, setDiseases] = useState([]);
  const [chatMessage, setChatMessage] = useState('');
  const [chatResponse, setChatResponse] = useState(null);

  useEffect(() => {
    fetchDiseases();
  }, []);

  const fetchDiseases = async () => {
    try {
      const response = await axios.get(`${API_URL}/diseases`);
      setDiseases(response.data.diseases);
    } catch (error) {
      console.error('Error fetching diseases:', error);
    }
  };

  const handleImageSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedImage(file);
      setResult(null);

      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handlePredict = async () => {
    if (!selectedImage) {
      alert('Please select an image first');
      return;
    }

    setLoading(true);

    try {
      const formData = new FormData();
      formData.append('file', selectedImage);

      const response = await axios.post(`${API_URL}/predict`, formData);
      setResult(response.data);
    } catch (error) {
      alert('Error: ' + (error.response?.data?.error || error.message));
    } finally {
      setLoading(false);
    }
  };

  const handleChat = async () => {
    if (!chatMessage.trim()) {
      return;
    }

    try {
      const response = await axios.post(`${API_URL}/chat`, {
        message: chatMessage
      });
      setChatResponse(response.data);
      setChatMessage('');
    } catch (error) {
      alert('Error: ' + error.message);
    }
  };

  return (
    <div className="app">
      <div className="container">
        {/* Header */}
        <div className="header">
          <Fish size={48} />
          <h1>AI Fish Disease Classifier</h1>
          <p>CNN + GenAI Chatbot for Smart Aquaculture</p>
        </div>

        <div className="content">
          <div className="main-grid">
            {/* Upload Section */}
            <div className="upload-section">
              <h3>
                <Upload size={20} /> Upload Fish Image
              </h3>

              <div
                className="dropzone"
                onClick={() => document.getElementById('file-input').click()}
              >
                <input
                  id="file-input"
                  type="file"
                  accept="image/*"
                  onChange={handleImageSelect}
                  style={{ display: 'none' }}
                />

                {imagePreview ? (
                  <img src={imagePreview} alt="Preview" className="image-preview" />
                ) : (
                  <div className="dropzone-content">
                    <Fish size={48} />
                    <p>Click to upload fish image</p>
                    <span>Supports: JPG, PNG</span>
                  </div>
                )}
              </div>

              <button
                onClick={handlePredict}
                disabled={!selectedImage || loading}
                className="predict-btn"
              >
                {loading ? 'Analyzing...' : 'Analyze Disease'}
              </button>

              {/* Result */}
              {result && (
                <div className={`result-card ${result.disease === 'Healthy Fish' ? 'healthy' : 'diseased'}`}>
                  {result.disease === 'Healthy Fish' ? (
                    <CheckCircle size={48} color="#28a745" />
                  ) : (
                    <AlertCircle size={48} color="#dc3545" />
                  )}

                  <h3>{result.disease}</h3>

                  <div className="result-details">
                    <div className="detail-item">
                      <span className="label">Confidence:</span>
                      <span className="value">{(result.confidence * 100).toFixed(1)}%</span>
                    </div>

                    {result.severity && (
                      <div className="detail-item">
                        <span className="label">Severity:</span>
                        <span className={`value severity-${result.severity.toLowerCase()}`}>
                          {result.severity}
                        </span>
                      </div>
                    )}

                    {result.urgent && (
                      <div className="urgent-warning">
                        ⚠️ Urgent attention required!
                      </div>
                    )}
                  </div>

                  <div className="treatment-section">
                    <h4>💊 Treatment Recommendation:</h4>
                    <p>{result.treatment}</p>
                  </div>
                </div>
              )}
            </div>

            {/* Disease Info Sidebar */}
            <div className="sidebar">
              <h3>Detectable Diseases</h3>
              <div className="diseases-list">
                {diseases.map((disease, idx) => (
                  <div key={idx} className="disease-item">
                    <h4>{disease.name}</h4>
                    <p>{disease.treatment}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Chat Section */}
          <div className="chat-section">
            <h3>
              <MessageCircle size={20} /> Ask AI Assistant
            </h3>
            <div className="chat-box">
              <div className="chat-input-group">
                <input
                  type="text"
                  placeholder="Ask about fish diseases, treatments, prevention..."
                  value={chatMessage}
                  onChange={(e) => setChatMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleChat()}
                />
                <button onClick={handleChat}>Send</button>
              </div>

              {chatResponse && (
                <div className="chat-response">
                  <p><strong>AI Assistant:</strong></p>
                  <p>{chatResponse.reply}</p>
                  {chatResponse.suggestions && (
                    <div className="suggestions">
                      <strong>Suggestions:</strong>
                      <ul>
                        {chatResponse.suggestions.map((suggestion, idx) => (
                          <li key={idx}>{suggestion}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="footer">
          <p>Built with ❤️ by Uday Kumar | Powered by TensorFlow & CNN</p>
        </div>
      </div>
    </div>
  );
}

export default App;