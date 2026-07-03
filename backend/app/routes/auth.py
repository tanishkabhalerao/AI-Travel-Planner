from fastapi import APIRouter

router = APIRouter()

@router.post("/register")
def register():
    return {
        "message": "User Registered Successfully"
    }

@router.post("/login")
def login():
    return {
        "message": "Login Successful"
    }