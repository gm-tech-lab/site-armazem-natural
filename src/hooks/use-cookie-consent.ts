import { useSyncExternalStore } from "react";

const STORAGE_KEY = "armazem-natural:cookie-consent";
const CONSENT_VERSION = 1;

type ConsentStatus = "accepted" | "declined";

interface StoredConsent {
  status: ConsentStatus;
  version: number;
  updatedAt: string;
}

let listeners: Array<() => void> = [];
let inMemoryConsent: StoredConsent | null = null;

function subscribe(listener: () => void) {
  listeners.push(listener);
  const handleStorage = () => {
    listener();
  };
  if (typeof window !== "undefined") {
    window.addEventListener("storage", handleStorage);
  }
  return () => {
    listeners = listeners.filter((existing) => existing !== listener);
    if (typeof window !== "undefined") {
      window.removeEventListener("storage", handleStorage);
    }
  };
}

function readStoredConsent(): StoredConsent | null {
  if (inMemoryConsent !== null) {
    return inMemoryConsent;
  }

  if (typeof window === "undefined") {
    return null;
  }

  // Tenta ler do localStorage
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as StoredConsent;
      if (parsed && parsed.version === CONSENT_VERSION) {
        inMemoryConsent = parsed;
        return parsed;
      }
    }
  } catch {
    // localStorage inacessível ou desabilitado
  }

  // Tenta ler dos document.cookie
  try {
    const cookies = document.cookie.split("; ");
    const cookie = cookies.find((row) => row.startsWith(`${STORAGE_KEY}=`));
    if (cookie) {
      const rawValue = decodeURIComponent(cookie.split("=")[1]);
      const parsed = JSON.parse(rawValue) as StoredConsent;
      if (parsed && parsed.version === CONSENT_VERSION) {
        inMemoryConsent = parsed;
        return parsed;
      }
    }
  } catch {
    // cookie inacessível
  }

  return null;
}

function getSnapshot(): StoredConsent | null {
  return readStoredConsent();
}

function getServerSnapshot(): StoredConsent | null {
  return null;
}

function persist(status: ConsentStatus) {
  const value: StoredConsent = {
    status,
    version: CONSENT_VERSION,
    updatedAt: new Date().toISOString(),
  };

  inMemoryConsent = value;

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
  } catch {
    // Segue com inMemoryConsent em caso de restrição no navegador mobile
  }

  try {
    const serialized = encodeURIComponent(JSON.stringify(value));
    const oneYear = 365 * 24 * 60 * 60;
    document.cookie = `${STORAGE_KEY}=${serialized}; path=/; max-age=${oneYear}; SameSite=Lax`;
  } catch {
    // Segue com inMemoryConsent
  }

  if (typeof window !== "undefined") {
    try {
      window.dispatchEvent(new Event("storage"));
    } catch {
      // ignore
    }
  }

  listeners.forEach((listener) => listener());
}

export function useCookieConsent() {
  const consent = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  return {
    status: consent?.status ?? null,
    hasResponded: consent !== null,
    accept: () => persist("accepted"),
    decline: () => persist("declined"),
  };
}

