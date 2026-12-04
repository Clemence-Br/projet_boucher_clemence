export interface DatabaseConfig {
  host: string;
  port: string;
  user: string;
  password: string;
  bdname: string;
}

export interface AppConfig {
  BDD: DatabaseConfig;
}

// On utilise directement la BDD de prod en env local (juste pour éviter de créer une BDD locale, c'est pas très propre, I know)
export const config: AppConfig = {
  BDD: {
    host:
      process.env.DB_HOST ||
      "dpg-dc9c0s0m7kps7382e8e0-a.oregon-postgres.render.com",
    port: process.env.DB_PORT || "5432",
    user: process.env.DB_USER || "pollution_user",
    password: process.env.DB_PASSWORD || "54oxnz4ya4HlxdGg9I8JxrAgGnmljYeN",
    bdname: process.env.DB_NAME || "pollution_db_fzjr",
  },
};

export const { BDD } = config;
export default config;
