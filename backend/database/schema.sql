CREATE TABLE IF NOT EXISTS events (
    id INTEGER PRIMARY KEY AUTOINCREMENT,

    event_type TEXT,
    event_date TEXT,
    budget INTEGER,
    guests INTEGER,

    location TEXT,
    venue_preference TEXT,
    indoor_outdoor TEXT,

    rooms INTEGER,

    decoration_theme TEXT,
    food_preference TEXT,

    photography TEXT,
    dj_required TEXT,
    accommodation TEXT,

    ai_plan TEXT,

    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);