/*
Arranca la app:
- Abre una ventana de Windows
- Carga el archivo main_gui.html
- Comprueba en silencio si hay una versión nueva en el repo de GitHub
*/

const { app, BrowserWindow } = require('electron');
const { autoUpdater } = require('electron-updater');
const path = require('path');

function createWindow() {
  const win = new BrowserWindow({
    width: 1200,
    height: 800,
    icon: path.join(__dirname, 'assets/TASK_TRACKER_logo.ico'),
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false
    }
  });

  // Oculta la barra superior clásica (Archivo, Editar, Ver...)
  win.setMenuBarVisibility(false);

  // Carga la pantalla principal (cambia esta ruta si en el futuro renombras el archivo)
  win.loadFile(path.join(__dirname, 'src/main_gui.html'));

  // Busca actualizaciones en GitHub y las descarga en segundo plano
  win.once('ready-to-show', () => {
    autoUpdater.checkForUpdatesAndNotify();
  });
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
