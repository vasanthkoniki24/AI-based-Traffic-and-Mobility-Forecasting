import os
import joblib


MODEL_DIR = "ml_models"


class ModelLoader:

    @staticmethod
    def save_model(model, model_name: str):
        os.makedirs(MODEL_DIR, exist_ok=True)

        model_path = os.path.join(
            MODEL_DIR,
            f"{model_name}.pkl"
        )

        joblib.dump(model, model_path)

        return model_path

    @staticmethod
    def load_model(model_name: str):
        model_path = os.path.join(
            MODEL_DIR,
            f"{model_name}.pkl"
        )

        if not os.path.exists(model_path):
            return None

        return joblib.load(model_path)