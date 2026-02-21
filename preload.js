// Minimal preload to satisfy BrowserWindow preload configuration.
// Extend this to expose safe APIs if needed.
const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('api', {
    saveFile: (content) => ipcRenderer.invoke('save-file', content)
});
