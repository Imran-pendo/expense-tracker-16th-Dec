type PendoMetadataValue = string | number | boolean | string[];

interface PendoIdentity {
  id: string;
  [key: string]: PendoMetadataValue;
}

interface PendoOptions {
  visitor: PendoIdentity;
  account?: PendoIdentity;
  buildId?: string;
}

interface Pendo {
  initialize(options: PendoOptions): void;
  identify(options: PendoOptions): void;
  clearSession(): void;
}

declare let pendo: Pendo;
