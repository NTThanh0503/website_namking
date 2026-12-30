CREATE TABLE mcp_grants (
 id serial PRIMARY KEY,
 session_hash text NOT NULL REFERENCES sessions(token_hash) ON DELETE CASCADE,
 client_id text NOT NULL,
 redirect_uri text NOT NULL,
 resource text NOT NULL,
 challenge text NOT NULL,
 code_hash text UNIQUE,
 access_hash text UNIQUE,
 expires_at timestamptz NOT NULL
);
CREATE INDEX mcp_session ON mcp_grants(session_hash);
