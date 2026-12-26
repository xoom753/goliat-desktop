const { app, BrowserWindow, Menu, session } = require('electron')

function createWindow () {
  // const goliatHost = 'https://goliatt.shares.zrok.io/'
  // const goliatLocalHost = process.platform === 'darwin' ? 'http://localhost:3001/' : 'http://localhost:9001/'
  const goliatKirbyHost = 'http://192.168.71.133:9001/'

  const win = new BrowserWindow({ width: 1200, height: 1000 })

  const loadOptions = { extraHeaders: 'skip_zrok_interstitial: 1\n' }
  win.loadURL(goliatKirbyHost, loadOptions)

  const template = [
    ...(process.platform === 'darwin' ? [{ role: 'appMenu' }] : []),
    {
      role: 'fileMenu',
      submenu: [
        // {
        //   label: 'goliatt host',
        //   click: () => {
        //     win.loadURL(goliatHost, loadOptions)
        //   }
        // },
        {
          label: 'kirby',
          click: () => {
            win.loadURL(goliatKirbyHost, loadOptions)
          }
        },
      ]
    },
    { role: 'editMenu' },
    // { role: 'viewMenu', submenu: [] },
    // { role: 'windowMenu', submenu: [] },
  ]

  const menu = Menu.buildFromTemplate(template)
  Menu.setApplicationMenu(menu)
}

// This method will be called when Electron has finished
// initialization and is ready to create browser windows.
// Some APIs can only be used after this event occurs.
app.whenReady().then(() => {
  createWindow()

  app.on('activate', function () {
    // On macOS it's common to re-create a window in the app when the
    // dock icon is clicked and there are no other windows open.
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
    // if (BaseWindow.getAllWindows().length === 0) createWindow()

  })
})

// Quit when all windows are closed, except on macOS. There, it's common
// for applications and their menu bar to stay active until the user quits
// explicitly with Cmd + Q.
app.on('window-all-closed', function () {
  if (process.platform !== 'darwin') app.quit()
})

// In this file you can include the rest of your app's specific main process
// code. You can also put them in separate files and require them here.
