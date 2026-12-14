from fastapi import FastAPI,HTTPException

app = FastAPI()

@app.get("/") # decorator to tell FastAPI that this is a GET request
def read_root():
    return {"message": "Hello, FastAPI"}

list1=[]
@app.post("/items")
def create_item(item:str):
    list1.append(item)
    return list1

@app.get("/items")
def list_items(limit:int=10):
    return items[:limit]

@app.get("/items/{item_id}")
def get_items(item_id:int)->str:
   if item_id <len(list1):
    return list1[item_id]
   else:
    raise HTTPException(status_code=404,detail=f"item{item_id} not found")