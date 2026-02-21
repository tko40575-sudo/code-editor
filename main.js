const { app, BrowserWindow, ipcMain, dialog } = require('electron');
const path = require('path');
const fs = require('fs');

function createWindow () {
  // Creates the physical desktop window
  const win = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      // A preload script runs in a privileged environment with access to Node.js APIs.
      // It's used to securely expose specific functionality to the renderer process.
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true, // Recommended for security
      nodeIntegration: false // Recommended for security
    }
  });

  // Loads your custom UI design
  win.loadFile('index.html');
  
  // Optional: removes the default top menu bar for a cleaner look
  win.setMenuBarVisibility(false); 
}

// Handle file save request
ipcMain.handle('save-file', async (event, content) => {
  const { canceled, filePath } = await dialog.showSaveDialog({
    filters: [{ name: 'HTML Files', extensions: ['html'] }]
  });
  if (!canceled && filePath) {
    fs.writeFileSync(filePath, content);
    return true;
  }
});

app.whenReady().then(createWindow);

// Quit when all windows are closed
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});