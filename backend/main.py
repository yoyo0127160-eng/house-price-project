import joblib
import pandas as pd
from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware

# تحميل النموذج والـ LabelEncoder مرة واحدة عند تشغيل السيرفر
model = joblib.load("house_price.pkl")
le = joblib.load("label_encoder.pkl")

app = FastAPI()

# السماح لموقع الواجهة (React) بالتواصل مع السيرفر
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# تعريف شكل البيانات القادمة من الواجهة (تأكد أن الأسماء مطابقة لتدريبك)
class PredictionRequest(BaseModel):
    area: float
    floor: int
    bathroom: int
    balcony: int
    furnishing: str
    status: str
    loc_extracted: str

# مسار التأكد من أن السيرفر يعمل
@app.get("/health")
async def health_check():
    return {"status": "ok"}

# مسار توقع السعر
@app.post("/predict")
async def predict_price(request: PredictionRequest):
    try:
        furnishing_val = le.transform([request.furnishing])[0]
    except:
        furnishing_val = 0
        
    try:
        status_val = le.transform([request.status])[0]
    except:
        status_val = 0
        
    try:
        loc_val = le.transform([request.loc_extracted])[0]
    except:
        loc_val = 0

    # بناء الـ DataFrame بنفس ترتيب الأعمدة أثناء التدريب
    input_data = pd.DataFrame([[
        request.area, request.floor, request.bathroom, request.balcony,
        furnishing_val, status_val, loc_val
    ]], columns=['area', 'floor', 'bathroom', 'balcony', 'Furnishing', 'Status', 'loc_extracted'])
    
    # التوقع
    prediction = model.predict(input_data)[0]

    return {"predicted_price": float(prediction)}