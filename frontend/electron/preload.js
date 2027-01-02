const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("electronAPI", {
  openFolder: () => ipcRenderer.invoke("folder:open"),
  listDir: (relPath) => ipcRenderer.invoke("folder:list", relPath),
});