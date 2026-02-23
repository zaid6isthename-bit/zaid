# Navi Mumbai House Price Predictor

A full-stack machine learning application that predicts property prices in Navi Mumbai with over 97% accuracy. Built with **FastAPI** (Backend) and **Next.js** (Frontend).

## 🚀 Project Architecture

- **Machine Learning**: Gradient Boosting Regressor trained on 2,500 records of Navi Mumbai real estate data.
- **Backend**: FastAPI (Python) serving the model via REST API.
- **Frontend**: Next.js (TypeScript) with Framer Motion for premium UI/UX.
- **Styling**: Vanilla CSS with modern Design Tokens.

## 🛠️ Tech Stack

### Backend
- FastAPI
- Scikit-Learn (Gradient Boosting)
- Pandas & NumPy
- Joblib (Model Serialization)
- Gunicorn/Uvicorn (Production Server)

### Frontend
- Next.js 14+ (App Router)
- TypeScript
- Framer Motion (Animations)
- Lucide React (Icons)
- CSS Variables (Design System)

## 📦 Deployment

### Backend (Render)
1. Push the `backend/` directory to GitHub.
2. Connect your repository to [Render](https://render.com).
3. Select "Web Service" and use the `render.yaml` or follow these settings:
   - **Environment**: Python
   - **Build Command**: `pip install -r requirements.txt`
   - **Start Command**: `gunicorn -w 4 -k uvicorn.workers.UvicornWorker main:app --bind 0.0.0.0:$PORT`

### Frontend (Vercel)
1. Push the `frontend/` directory to GitHub.
2. Import project into [Vercel](https://vercel.com).
3. Set Environment Variable:
   - `NEXT_PUBLIC_API_URL`: Your deployed Render backend URL.

## 🛠️ Local Development

### 1. Backend
```bash
cd backend
pip install -r requirements.txt
python main.py
```

### 2. Frontend
```bash
cd frontend
npm install
npm run dev
```

## 📊 Model Performance
- **R² Score**: 0.9739
- **Features**: Location, Area (sqft), BHK, Bathrooms, Floor, Age, Parking, Lift.
- **Supported Localities**: Vashi, Kharghar, Panvel, Belapur, Seawoods, Nerul, Airoli, Ghansoli, Koparkhairane, Kamothe, Kalamboli, Ulwe.

---
Developed with ❤️ for Navi Mumbai Real Estate Analytics.
