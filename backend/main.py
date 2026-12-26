from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional

app = FastAPI()

# Our data. For now it is just a Python list. A real database comes in step 5.
tasks = [
    {"id": 1, "title": "Learn how FE and BE talk", "priority": "high", "done": False},
    {"id": 2, "title": "Learn React", "priority": "low", "done": False},
    {"id": 3, "title": "In My Demo Classes", "priority": "high", "done": False}
]

# Middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)

class TaskCreate(BaseModel):
    title: str
    priority: str = "low"

class TaskUpdate(BaseModel):
    title: Optional[str] = None
    done: Optional[bool] = None

# When someone asks for GET /tasks, run this function and send back the list.
@app.get("/tasks")
def get_tasks():
    return tasks


@app.get("/hello")
def greet():
    return {"message": "Hello by Preet"}

@app.post("/tasks", status_code=201)
def add_task(new_task: TaskCreate):
    next_id = max([task["id"] for task in tasks], default=0) + 1
    task = {"id": next_id, "title": new_task.title, "priority": new_task.priority, "done": False}
    tasks.append(task)
    return task

@app.delete("/tasks/{task_id}", status_code = 204)
def delete_task(task_id: int):
    for task in tasks:
        if task["id"] == task_id:
            tasks.remove(task)
            return
    raise HTTPException(status_code=404, detail="Task not found")

@app.patch("/tasks/{task_id}")
def update_task(task_id: int, changes: TaskUpdate):
    for task in tasks:
        if task["id"] == task_id:
            if changes.title is not None:
                task["title"] = changes.title
            if changes.done is not None:
                task["done"] = changes.done
            return task
    raise HTTPException(status_code=404, detail="Task not found")
