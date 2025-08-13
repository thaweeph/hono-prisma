declare module "bun" {
  interface Env {
    X_USERNAME: string;
    X_PASSWORD: string;
    ACCESS_TOKEN: string;
  }
}
