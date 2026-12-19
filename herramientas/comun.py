"""Cosas compartidas por las herramientas de revisión de Salma Perfum."""
import re
import unicodedata


def sin_tildes(texto):
    t = unicodedata.normalize("NFD", texto.lower())
    return "".join(c for c in t if unicodedata.category(c) != "Mn")


def palabras(texto):
    return re.findall(r"\$?\d[\d.,]*\d|\$?\d|[a-záéíóúñü]+", texto.lower())


# Palabras prohibidas por tono (paisa/rolo) o que suenan a robot/IA.
PROHIBIDAS_TONO = ["parcero", "parce", "bacano", "chimba", "que mas pues", "berraco"]
PALABRAS_ROBOT = [
    "descubre", "sumergete", "sumérgete", "eleva tu", "experiencia unica", "no te lo pierdas",
    "en el mundo de", "sin lugar a dudas", "te invitamos a", "deja de scrollear",
    "no pases", "espera", "increible", "imperdible", "potencia tu", "transforma tu",
]
SALUDOS = ["hola", "buenas", "hey", "que tal", "bienvenidos", "hoy les traigo", "hoy te traigo"]
CTA_LOCAL = ["galeria", "g135", "g136", "local", "ven ", "vente", "pasa por", "whatsapp", "315 835 5822", "3158355822", "escribenos", "escribeme"]
LOCAL = ["valledupar", "galeria", "vallenat", "novena", "costeñ", "coste", "valle", "g135", "g136", "calor"]
PROMESAS_FALSAS = ["original a $", "100% original", "dura 48", "dura 24 horas", "replica exacta"]


def encontrar(texto, lista):
    t = sin_tildes(texto)
    return [p for p in lista if sin_tildes(p) in t]
