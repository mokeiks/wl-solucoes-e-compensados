from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime, timezone

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Define Models
class ContactMessage(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: EmailStr
    phone: Optional[str] = None
    subject: str
    message: str
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class ContactMessageCreate(BaseModel):
    name: str
    email: EmailStr
    phone: Optional[str] = None
    subject: str
    message: str

class ConsultationRequest(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: EmailStr
    phone: str
    company: Optional[str] = None
    interest: str
    preferred_date: Optional[str] = None
    preferred_time: Optional[str] = None
    notes: Optional[str] = None
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class ConsultationRequestCreate(BaseModel):
    name: str
    email: EmailStr
    phone: str
    company: Optional[str] = None
    interest: str
    preferred_date: Optional[str] = None
    preferred_time: Optional[str] = None
    notes: Optional[str] = None

class Article(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    slug: str
    summary: str
    content: str
    category: str
    image_url: Optional[str] = None
    published: bool = True
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class PlywoodType(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str
    name: str
    description: str
    applications: List[str]
    moisture_resistance: str
    durability: str
    recommended_for: List[str]

class PlywoodUse(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str
    name: str
    description: str
    recommended_types: List[str]
    icon: str

# Routes
@api_router.get("/")
async def root():
    return {"message": "WL Compensados API"}

# Contact Messages
@api_router.post("/contact", response_model=ContactMessage)
async def create_contact_message(input: ContactMessageCreate):
    contact_dict = input.model_dump()
    contact_obj = ContactMessage(**contact_dict)
    doc = contact_obj.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    await db.contact_messages.insert_one(doc)
    return contact_obj

@api_router.get("/contact", response_model=List[ContactMessage])
async def get_contact_messages():
    messages = await db.contact_messages.find({}, {"_id": 0}).to_list(1000)
    for msg in messages:
        if isinstance(msg['created_at'], str):
            msg['created_at'] = datetime.fromisoformat(msg['created_at'])
    return messages

# Consultation Requests
@api_router.post("/consultation", response_model=ConsultationRequest)
async def create_consultation_request(input: ConsultationRequestCreate):
    consultation_dict = input.model_dump()
    consultation_obj = ConsultationRequest(**consultation_dict)
    doc = consultation_obj.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    await db.consultation_requests.insert_one(doc)
    return consultation_obj

@api_router.get("/consultation", response_model=List[ConsultationRequest])
async def get_consultation_requests():
    requests = await db.consultation_requests.find({}, {"_id": 0}).to_list(1000)
    for req in requests:
        if isinstance(req['created_at'], str):
            req['created_at'] = datetime.fromisoformat(req['created_at'])
    return requests

# Plywood Types (static data)
@api_router.get("/plywood-types", response_model=List[PlywoodType])
async def get_plywood_types():
    return [
        PlywoodType(
            id="resinado",
            name="Compensado Resinado",
            description="Compensado com cola fenólica WBP, resistente à umidade. Ideal para uso externo e ambientes úmidos.",
            applications=["Construção civil", "Formas para concreto", "Obras externas"],
            moisture_resistance="Alta",
            durability="Alta",
            recommended_for=["Formas de concreto", "Construção civil", "Andaimes"]
        ),
        PlywoodType(
            id="plastificado",
            name="Compensado Plastificado",
            description="Compensado revestido com filme fenólico, superfície lisa e impermeável. Permite múltiplas utilizações.",
            applications=["Formas para concreto aparente", "Pisos de caminhão", "Bases de máquinas"],
            moisture_resistance="Muito Alta",
            durability="Muito Alta",
            recommended_for=["Concreto aparente", "Carrocerias", "Pisos industriais"]
        ),
        PlywoodType(
            id="naval",
            name="Compensado Naval",
            description="Compensado com cola especial para exposição constante à água. Madeira selecionada, sem defeitos.",
            applications=["Embarcações", "Áreas molhadas", "Decks"],
            moisture_resistance="Extrema",
            durability="Extrema",
            recommended_for=["Barcos", "Piscinas", "Áreas externas permanentes"]
        ),
        PlywoodType(
            id="estrutural",
            name="Compensado Estrutural",
            description="Compensado de alta resistência mecânica para uso em estruturas. Certificado para cargas.",
            applications=["Estruturas", "Mezaninos", "Coberturas"],
            moisture_resistance="Média-Alta",
            durability="Alta",
            recommended_for=["Estruturas de madeira", "Mezaninos", "Telhados"]
        ),
        PlywoodType(
            id="comum",
            name="Compensado Comum",
            description="Compensado para uso interno, com cola MR. Econômico e versátil para aplicações secas.",
            applications=["Móveis", "Marcenaria", "Divisórias internas"],
            moisture_resistance="Baixa",
            durability="Média",
            recommended_for=["Móveis", "Embalagens", "Forros internos"]
        )
    ]

# Plywood Uses (static data)
@api_router.get("/plywood-uses", response_model=List[PlywoodUse])
async def get_plywood_uses():
    return [
        PlywoodUse(
            id="construcao",
            name="Construção Civil",
            description="O compensado é essencial na construção civil, desde formas para concreto até estruturas temporárias e permanentes.",
            recommended_types=["Compensado Resinado", "Compensado Plastificado", "Compensado Estrutural"],
            icon="HardHat"
        ),
        PlywoodUse(
            id="formas",
            name="Formas para Concreto",
            description="Para moldar o concreto com perfeição. O tipo certo evita aderência, permite reuso e garante acabamento.",
            recommended_types=["Compensado Plastificado", "Compensado Resinado"],
            icon="Ruler"
        ),
        PlywoodUse(
            id="moveis",
            name="Móveis",
            description="Na marcenaria, o compensado oferece estabilidade dimensional superior à madeira maciça, com menor custo.",
            recommended_types=["Compensado Comum", "Compensado Naval"],
            icon="Sofa"
        ),
        PlywoodUse(
            id="carrocerias",
            name="Carrocerias e Caminhões",
            description="Pisos e laterais de caminhões exigem compensado que resista a impactos, peso e intempéries.",
            recommended_types=["Compensado Plastificado", "Compensado Naval"],
            icon="Truck"
        ),
        PlywoodUse(
            id="marcenaria",
            name="Marcenaria",
            description="Do artesanal ao industrial, o compensado é a base de projetos duráveis e com bom acabamento.",
            recommended_types=["Compensado Comum", "Compensado Resinado"],
            icon="Hammer"
        ),
        PlywoodUse(
            id="industria",
            name="Indústria",
            description="Embalagens, pallets, bases de máquinas e inúmeras aplicações industriais.",
            recommended_types=["Compensado Comum", "Compensado Resinado", "Compensado Estrutural"],
            icon="Factory"
        )
    ]

# Articles (Educational Content)
@api_router.get("/articles", response_model=List[Article])
async def get_articles():
    # Return sample articles if collection is empty
    articles = await db.articles.find({}, {"_id": 0}).to_list(100)
    if not articles:
        return [
            Article(
                id="1",
                title="Como escolher o compensado certo para sua obra",
                slug="como-escolher-compensado-certo",
                summary="Guia completo para não errar na especificação do compensado. Evite prejuízos e retrabalho.",
                content="O compensado é um material versátil, mas a escolha errada pode custar caro...",
                category="Guias",
                image_url="https://images.pexels.com/photos/5466146/pexels-photo-5466146.jpeg"
            ),
            Article(
                id="2",
                title="Diferenças entre MDF, MDP e Compensado",
                slug="diferencas-mdf-mdp-compensado",
                summary="Entenda as diferenças técnicas e saiba quando usar cada material.",
                content="MDF, MDP e compensado são frequentemente confundidos...",
                category="Educacional",
                image_url="https://images.pexels.com/photos/4481256/pexels-photo-4481256.jpeg"
            ),
            Article(
                id="3",
                title="Compensado para formas: quantas vezes posso reutilizar?",
                slug="reutilizacao-compensado-formas",
                summary="Saiba como maximizar o uso do compensado em formas de concreto.",
                content="A reutilização do compensado depende de vários fatores...",
                category="Técnico",
                image_url="https://images.pexels.com/photos/8820168/pexels-photo-8820168.jpeg"
            )
        ]
    for article in articles:
        if isinstance(article.get('created_at'), str):
            article['created_at'] = datetime.fromisoformat(article['created_at'])
    return articles

# Company Info (static)
@api_router.get("/company-info")
async def get_company_info():
    return {
        "name": "WL – Soluções, Representações e Consultoria em Compensados",
        "short_name": "WL Compensados",
        "years_experience": 25,
        "phone": "+55 42 8869-7104",
        "email": "wlrepresentacoes25@gmail.com",
        "instagram": "wlsolucoescompensados",
        "whatsapp": "5542988697104",
        "consultant": {
            "name": "Edgar da Luz Walter",
            "experience": "25 anos de experiência prática exclusiva com compensado",
            "specialties": ["Consultoria técnica", "Especificação de materiais", "Treinamentos"]
        },
        "mission": "Levar conhecimento técnico do compensado ao mercado e transformar compra em decisão segura.",
        "vision": "Ser referência nacional em informação, consultoria e fornecimento técnico de compensados.",
        "values": ["Experiência", "Honestidade técnica", "Responsabilidade", "Respeito ao dinheiro do cliente"]
    }

# Include the router
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
