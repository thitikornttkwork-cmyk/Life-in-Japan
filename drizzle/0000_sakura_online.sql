CREATE TABLE IF NOT EXISTS players (id TEXT PRIMARY KEY, token TEXT NOT NULL, room TEXT NOT NULL, name TEXT NOT NULL, avatar INTEGER NOT NULL, outfit INTEGER NOT NULL, x REAL NOT NULL, z REAL NOT NULL, height REAL NOT NULL, face REAL NOT NULL, moving INTEGER NOT NULL, running INTEGER NOT NULL, emote TEXT NOT NULL, updated INTEGER NOT NULL, sent INTEGER NOT NULL DEFAULT 0, translate_window INTEGER NOT NULL DEFAULT 0, translate_count INTEGER NOT NULL DEFAULT 0);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS player_room ON players(room,updated);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS messages (seq INTEGER PRIMARY KEY AUTOINCREMENT, room TEXT NOT NULL, player TEXT NOT NULL, name TEXT NOT NULL, original TEXT NOT NULL, japanese TEXT NOT NULL, meaning TEXT NOT NULL, emote TEXT NOT NULL, created INTEGER NOT NULL);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS message_room ON messages(room,seq);
