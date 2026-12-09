interface UpdateInfo {
  upToDate: boolean;
  current: string;
  latest: string;
  releaseUrl?: string;
  downloadUrl?: string;
  zipUrl?: string;
  newApp?: string;
  auto?: boolean;
  notes?: string;
  error?: string;
}

interface Window {
  stemify?: {
    platform: string;
    backendUrl: string;
    onBackendStatus: (cb: (msg: string) => void) => void;
    checkUpdate: () => Promise<UpdateInfo>;
    downloadUpdate: (zipUrl?: string) => Promise<{ ok: boolean; newApp?: string; error?: string }>;
    installUpdate: (newApp?: string) => Promise<void>;
    onUpdateEvent: (cb: (e: { type: string; percent?: number; error?: string }) => void) => () => void;
    openExternal: (url: string) => void;
  };
}
