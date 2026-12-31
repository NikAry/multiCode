const { app, BrowserWindow, protocol, net } = require("electron");
const path = require("node:path");
const {pathToFileURL} = require('node:url')

const outDir = path.join(__dirname, "..", "out");

protocol.registerSchemesAsPrivileged([
  { scheme: "app", privileges: { standard: true, secure: true, supportFetchAPI: true } },
]);

function createWindow() {
  const window = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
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