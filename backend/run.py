import uvicorn


if __name__ == "main":
    uvicorn.run(
        "app.main:app",
        host="127.0.0.1",
        port=9000,
        reload=True,
    )