from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    PROJECT_NAME: str = "AI Traffic & Mobility Forecasting System"
    API_PREFIX: str = "/api/v1"

    DATABASE_URL: str
    REDIS_URL: str

    UPLOAD_DIR: str = "uploads"

    class Config:
        env_file = ".env"


settings = Settings()