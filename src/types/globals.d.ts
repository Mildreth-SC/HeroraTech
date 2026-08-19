export {};

declare global {
  interface UserPublicMetadata {
    herora?: import("../lib/types").HeroraAccount;
  }
}
