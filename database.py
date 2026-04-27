"""
The Spec-Lead Engine — Database (SQLite)
"""
import sqlite3
import os
from config import DATABASE_PATH


def get_db():
    os.makedirs(os.path.dirname(DATABASE_PATH), exist_ok=True)
    conn = sqlite3.connect(DATABASE_PATH)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA journal_mode=WAL")
    conn.execute("PRAGMA foreign_keys=ON")
    return conn


def init_db():
    conn = get_db()
    conn.executescript("""
        CREATE TABLE IF NOT EXISTS leads (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            address TEXT,
            phone TEXT,
            email TEXT,
            website TEXT,
            category TEXT,
            google_rating REAL,
            review_count INTEGER,
            mobile_score INTEGER,
            seo_score INTEGER,
            accessibility_score INTEGER,
            fcp_ms REAL,
            lcp_ms REAL,
            cls REAL,
            speed_index REAL,
            is_wordpress INTEGER DEFAULT 0,
            wp_confidence TEXT,
            wp_signals TEXT,
            status TEXT DEFAULT 'novo',
            notes TEXT,
            demo_url TEXT,
            logo_url TEXT,
            hero_image_url TEXT,
            selected_template TEXT,
            search_query TEXT,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            contacted_at TIMESTAMP
        );

        CREATE TABLE IF NOT EXISTS search_history (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            query TEXT NOT NULL,
            results_count INTEGER DEFAULT 0,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );

        CREATE TABLE IF NOT EXISTS message_templates (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            channel TEXT NOT NULL,
            subject TEXT,
            body TEXT NOT NULL,
            is_default INTEGER DEFAULT 0,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );
    """)
    # Insert default message templates if none exist
    existing = conn.execute("SELECT COUNT(*) FROM message_templates").fetchone()[0]
    if existing == 0:
        conn.execute("""
            INSERT INTO message_templates (name, channel, body, is_default) VALUES
            ('1. Curta (Recomendado)', 'whatsapp',
             'Olá {nome}, tudo bem? 👋\n\nDei uma olhada no site da {empresa} e vi um super potencial, mas notei que a performance no Google pode estar limitando seus clientes.\n\nFiz um projeto de demonstração para vocês: {demo_url}\n\nConsegue ver rapidinho e me dizer o que acha?',
             1)
        """)
        conn.execute("""
            INSERT INTO message_templates (name, channel, body, is_default) VALUES
            ('2. Direta (Olá, tudo bem?)', 'whatsapp',
             'Olá {nome}, tudo bem?\n\nSou desenvolvedor e criei uma versão atualizada e muito mais rápida para o site da {empresa}.\n\nDá uma olhada de forma gratuita aqui: {demo_url}\n\nO que achou do novo visual?',
             0)
        """)
        conn.execute("""
            INSERT INTO message_templates (name, channel, body, is_default) VALUES
            ('3. Focada em SEO/Resultados', 'whatsapp',
             'Oi {nome}! Me chamo Bebeto.\n\nEstava analisando as buscas na região e encontrei a {empresa}. O serviço de vocês é excelente, mas o site atual pode estar perdendo clientes para a concorrência por causa da velocidade de carregamento.\n\nPara te mostrar na prática, construí um modelo de alta conversão focado no seu negócio:\n🔗 {demo_url}\n\nPosso te explicar em 5 minutos como isso funciona?',
             0)
        """)
        conn.execute("""
            INSERT INTO message_templates (name, channel, subject, body, is_default) VALUES
            ('Email Profissional', 'email',
             'Seu site pode trazer mais clientes — veja a demonstração',
             'Olá {nome},\n\nMe chamo Bebeto e sou desenvolvedor web especializado em criar sites de alta performance.\n\nAnalisei o site da {empresa} e identifiquei oportunidades de melhoria que podem aumentar significativamente sua visibilidade no Google.\n\nPreparei uma demonstração gratuita e sem compromisso:\n🔗 {demo_url}\n\nGostaria de agendar 10 minutos para conversarmos sobre como posso ajudar?\n\nAbraço,\nBebeto',
             1)
        """)
    conn.commit()
    conn.close()


def dict_from_row(row):
    if row is None:
        return None
    return dict(row)


def dicts_from_rows(rows):
    return [dict(r) for r in rows]
