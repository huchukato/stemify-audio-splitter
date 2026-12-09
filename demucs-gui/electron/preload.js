const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('stemify', {
  platform: process.platform,
  backendUrl: 'http://127.0.0.1:5001',
  onBackendStatus: (cb) =>
    ipcRenderer.on('backend-status', (_e, msg) => cb(msg)),
  checkUpdate: () => ipcRenderer.invoke('update:check'),
  downloadUpdate: (zipUrl) => ipcRenderer.invoke('update:download', { zipUrl }),
  installUpdate: (newApp) => ipcRenderer.invoke('update:install', { newApp }),
  onUpdateEvent: (cb) => {
    const listener = (_e, ev) => cb(ev);
    ipcRenderer.on('update:event', listener);
    return () => ipcRenderer.removeListener('update:event', listener);
  },
  openExternal: (url) => ipcRenderer.send('update:open', url),
});
