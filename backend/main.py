from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from engine import get_query_engine, DATA_DIR, PERSIST_DIR
import shutil, os

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/upload")
async def upload_file(file: UploadFile = File(...)):
    if not os.path.exists(DATA_DIR): os.makedirs(DATA_DIR)
    file_path = os.path.join(DATA_DIR, file.filename)
    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)
    if os.path.exists(PERSIST_DIR): shutil.rmtree(PERSIST_DIR)
    return {"message": "Success"}

@app.get("/ask")
async def ask_question(question: str):
    query_engine = get_query_engine()
    response = query_engine.query(question)
    return {"answer": str(response)}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)