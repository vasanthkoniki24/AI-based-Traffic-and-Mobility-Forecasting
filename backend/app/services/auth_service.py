from sqlalchemy.orm import Session

from app.models.user import User

from app.auth.password_handler import (
    PasswordHandler
)

from app.auth.jwt_handler import (
    JWTHandler
)


class AuthService:

    @staticmethod
    def register(
        db: Session,
        payload
    ):

        existing_user = (
            db.query(User)
            .filter(User.email == payload.email)
            .first()
        )

        if existing_user:
            raise ValueError(
                "Email already registered"
            )

        hashed_password = (
            PasswordHandler.hash_password(
                payload.password
            )
        )

        user = User(
            full_name=payload.full_name,
            email=payload.email,
            password=hashed_password,
        )

        db.add(user)

        db.commit()

        db.refresh(user)

        return user

    @staticmethod
    def login(
        db: Session,
        payload
    ):

        user = (
            db.query(User)
            .filter(User.email == payload.email)
            .first()
        )

        if not user:
            raise ValueError(
                "Invalid credentials"
            )

        valid = (
            PasswordHandler.verify_password(
                payload.password,
                user.password
            )
        )

        if not valid:
            raise ValueError(
                "Invalid credentials"
            )

        token = (
            JWTHandler.create_access_token({
                "sub": user.email,
                "role": user.role,
            })
        )

        return {
            "access_token": token,
            "token_type": "bearer",
        }