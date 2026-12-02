from datetime import datetime
from typing import Literal
import nh3

from pydantic import BaseModel, ConfigDict, Field, field_validator, EmailStr

ItemType = Literal["parcours", "competence", "realisation", "blog"]


class LoginRequest(BaseModel):
    username: str = Field(min_length=2, max_length=80)
    password: str = Field(min_length=8, max_length=200)


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"


class ItemContent(BaseModel):
    """Contenu structuré d'un item — tous les champs sont optionnels pour rétrocompatibilité."""
    # Outils et technologies utilisés (séparés par virgule)
    tools: str | None = Field(default=None, max_length=1000)
    # URL vers un fichier PDF attaché
    pdf_url: str | None = Field(default=None, max_length=500)
    # Phases / étapes du projet (liste de dicts {title, description})
    phases: list[dict] | None = Field(default=None)
    # Déploiement (texte libre)
    deployment: str | None = Field(default=None, max_length=2000)
    # Tests réels effectués
    real_tests: str | None = Field(default=None, max_length=2000)
    # Licences open-source
    licenses: str | None = Field(default=None, max_length=500)
    # Points forts / repères (utilisés dans la sidebar de la vue détail)
    landmarks: list[str] | None = Field(default=None)
    # Champ libre pour extensions futures
    extra: dict | None = Field(default=None)

    model_config = ConfigDict(extra="allow")


class ItemBase(BaseModel):
    type: ItemType
    category: str = Field(min_length=2, max_length=80)
    featured: bool = False
    display_order: int = Field(default=0, ge=0, le=100000)
    title: str = Field(min_length=2, max_length=140)
    subtitle: str = Field(min_length=2, max_length=180)
    description: str = Field(min_length=10, max_length=5000)
    github_url: str | None = Field(default=None, max_length=500)
    demo_url: str | None = Field(default=None, max_length=500)
    image_url: str | None = Field(default=None, max_length=2000)  # peut contenir plusieurs URLs séparées par \n
    content: ItemContent | None = Field(default=None)

    @field_validator("github_url", "demo_url", "image_url", mode="before")
    @classmethod
    def empty_string_to_none(cls, value: str | None) -> str | None:
        if isinstance(value, str) and not value.strip():
            return None
        return value


class ItemCreate(ItemBase):
    pass


class ItemUpdate(ItemBase):
    pass


class ItemRead(ItemBase):
    id: int
    created_at: datetime
    updated_at: datetime

    model_config = ConfigDict(from_attributes=True)


class TagBase(BaseModel):
    type: ItemType
    name: str = Field(min_length=2, max_length=80)


class TagCreate(TagBase):
    pass


class TagRead(TagBase):
    id: int
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)


class TestimonialBase(BaseModel):
    client_name: str = Field(min_length=2, max_length=140)
    client_company: str | None = Field(default=None, max_length=140)
    linkedin_url: str | None = Field(default=None, max_length=500)
    content: str = Field(min_length=5, max_length=2000)

    @field_validator("client_company", "linkedin_url", mode="before")
    @classmethod
    def empty_string_to_none(cls, value: str | None) -> str | None:
        if isinstance(value, str) and not value.strip():
            return None
        return value

    @field_validator("content", "client_name", "client_company", mode="after")
    @classmethod
    def sanitize_html(cls, value: str | None) -> str | None:
        if isinstance(value, str):
            # nh3.clean supprime toutes les balises HTML dangereuses (protection XSS)
            return nh3.clean(value)
        return value

class TestimonialCreate(TestimonialBase):
    pass


class TestimonialUpdate(BaseModel):
    is_visible: bool


class TestimonialRead(TestimonialBase):
    id: int
    is_visible: bool
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)


class ContactRequest(BaseModel):
    email: EmailStr = Field(max_length=150)
    subject: str | None = Field(default=None, max_length=150)
    message: str = Field(min_length=10, max_length=3000)

    @field_validator("subject", "message", mode="after")
    @classmethod
    def sanitize_html(cls, value: str | None) -> str | None:
        if isinstance(value, str):
            return nh3.clean(value)
        return value

