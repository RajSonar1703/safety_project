from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/alerts")
def get_alerts():
    return [
        {"title": "Rainfall", "value": "48.3 mm", "status": "Warning"},
        {"title": "Water Level", "value": "23.7 m", "status": "Danger"}
    ]
