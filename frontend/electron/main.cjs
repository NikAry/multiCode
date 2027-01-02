const { app, BrowserWindow, protocol, net, ipcMain, dialog } = require("electron");
const path = require("node:path");
const {pathToFileURL} = require('node:url')
const fs = require("node:fs/promises");

const outDir = path.join(__dirname, "..", "out");

protocol.registerSchemesAsPrivileged([
  { scheme: "app", privileges: { standard: true, secure: true, supportFetchAPI: true } },
]);

// file and folder function
let rootDir = null;

async function listDir(relPath=""){
  if (!rootDir) return [];
  const target = path.resolve(rootDir, relPath);
  const rel = path.relative(rootDir, target);
  if (rel.split(path.sep)[0] === ".." || path.isAbsolute(rel)) {
    throw new Error("Outside the selected folder");
  }
  const entries = await fs.readdir(target, { withFileTypes: true });
  return entries
    .map((e) => ({
      name: e.name,
      path: path.join(rel, e.name),
      isDirectory: e.isDirectory(),
    }))
    .sort((a, b) => b.isDirectory - a.isDirectory || a.name.localeCompare(b.name));
}

ipcMain.handle("folder:open", async () => {
  const { canceled, filePaths } = await dialog.showOpenDialog({
    properties: ["openDirectory"],
  });
  if (canceled) return null;
  rootDir = filePaths[0];
  return { name: path.basename(rootDir), entries: await listDir() };
});

ipcMain.handle("folder:list", (_event, relPath) => listDir(relPath));


function createWindow() {
  const window = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });

  if (app.isPackaged) {
    window.loadURL("app://local/");
  } else {
    window.loadURL("http://localhost:3000");
  }
}

app.whenReady().then(()=>{
  protocol.handle("app", (request) => {
    let { pathname } = new URL(request.url);
    pathname = decodeURIComponent(pathname);
    if (pathname.endsWith("/")) pathname += "index.html";

    const filePath = path.join(outDir, pathname);
    if (!filePath.startsWith(outDir + path.sep)) {
      return new Response("Forbidden", { status: 403 });
    }
    return net.fetch(pathToFileURL(filePath).toString());
  });
  createWindow();
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});

app.on("activate", () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});