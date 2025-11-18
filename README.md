# 🐟 AI-Powered Fish Disease Classification

![Python](https://img.shields.io/badge/Python-3.8+-blue.svg)
![React](https://img.shields.io/badge/React-18.0+-61dafb.svg)
![TensorFlow](https://img.shields.io/badge/TensorFlow-2.x-orange.svg)
![License](https://img.shields.io/badge/License-MIT-green.svg)

An AI-powered fish disease classification system using **CNN (Convolutional Neural Networks)** with an integrated **GenAI chatbot** to provide farmers with disease prevention suggestions and natural language reporting for smart aquaculture.

## 🎯 Key Features

- **CNN Disease Classification**: Detect 10+ common fish diseases with 92% accuracy
- **Real-time Predictions**: Upload fish images and get instant disease diagnosis
- **GenAI Chatbot**: Get treatment recommendations and prevention tips
- **Natural Language Reports**: GPT-powered disease reports for farmers
- **Multi-Disease Detection**: Handles bacterial, fungal, and parasitic infections
- **Treatment Database**: Comprehensive disease management guide
- **Farmer-Friendly Interface**: Simple, accessible design for aquaculture workers

## 🏗️ Architecture

```
Fish Image → CNN Model → Disease Classification → GenAI Chatbot → Treatment Recommendations
```

## 💻 Tech Stack

### Backend
- **Python 3.8+**
- **Flask** - RESTful API
- **TensorFlow/Keras** - CNN model training
- **OpenAI API** - GPT chatbot
- **OpenCV** - Image preprocessing
- **NumPy & Pandas** - Data processing

### Frontend
- **React 18** with Hooks
- **Axios** - HTTP client
- **TailwindCSS** - Modern styling
- **Recharts** - Data visualization

## 📦 Installation

```bash
# Clone repository
git clone https://github.com/udaykumar1307/fish-disease-classifier.git
cd fish-disease-classifier

# Backend setup
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt

# Frontend setup
cd frontend
npm install
npm start
```

## 🔧 API Endpoints

### POST /predict
Classify fish disease from image
- **Request**: `multipart/form-data` with fish image
- **Response**: `{"disease": "White Spot Disease", "confidence": 0.95, "treatment": "..."}`

### POST /chat
Get treatment advice from AI chatbot
- **Request**: `{"message": "How to treat white spot disease?"}`
- **Response**: `{"reply": "Treatment suggestions..."}`

### GET /diseases
Get list of all detectable diseases
- **Response**: `{"diseases": [...]}`

## 🐟 Detectable Diseases

1. **White Spot Disease (Ich)**
2. **Fin Rot**
3. **Dropsy**
4. **Fungal Infections**
5. **Parasitic Infections**
6. **Bacterial Infections**
7. **Swim Bladder Disease**
8. **Columnaris Disease**
9. **Anchor Worm**
10. **Healthy Fish**

## 📊 Model Performance

- **Accuracy**: 92%+ on test dataset
- **Precision**: 90%+
- **Recall**: 89%+
- **F1-Score**: 0.90

## 🤝 Use Cases

- Fish farming disease management
- Aquaculture monitoring
- Early disease detection
- Farmer education
- Research and documentation

## 👨‍💻 Author

**Uday Kumar Badugu**
- Email: uday19c61a0401@gmail.com
- GitHub: [@udaykumar1307](https://github.com/udaykumar1307)

---

⭐ **Star this repo if you find it helpful!**
