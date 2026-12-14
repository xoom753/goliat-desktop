// Modules to control application life and create native browser window
const { app, BrowserWindow, Menu, session } = require('electron')

// const { shell } = require('electron/common')
// const { app, Menu } = require('electron/main')

// const { app } = require('electron')

// const { BaseWindow, WebContentsView } = require('electron')

const path = require('node:path')

function createWindow () {
  // Create the browser window.
  // const mainWindow = new BrowserWindow({
  //   width: 800,
  //   height: 600,
  //   webPreferences: {
  //     preload: path.join(__dirname, 'preload.js')
  //   }
  // })

  // // and load the index.html of the app.
  // mainWindow.loadFile('index.html')

  // Open the DevTools.
  // mainWindow.webContents.openDevTools()




  // const win = new BaseWindow({ width: 800, height: 400 })

  // const view1 = new WebContentsView()
  // win.contentView.addChildView(view1)
  // view1.webContents.loadURL('https://electronjs.org')
  // view1.setBounds({ x: 0, y: 0, width: 400, height: 400 })

  // const view2 = new WebContentsView()
  // win.contentView.addChildView(view2)
  // view2.webContents.loadURL('https://github.com/electron/electron')
  // view2.setBounds({ x: 400, y: 0, width: 400, height: 400 })

//   const win = new BaseWindow({ width: 800, height: 400 })
//   const view = new WebContentsView()
//   win.contentView.addChildView(view)
//   view.webContents.loadURL('http://localhost:3001/')
//   view.webContents.openDevTools()


//   const win = new BrowserWindow()
// const options = { extraHeaders: 'pragma: no-cache\n' }
// win.webContents.loadURL('https://github.com', options)


// const { BrowserWindow } = require('electron')

// skip_zrok_interstitial

const goliatHost = 'https://goliatt.shares.zrok.io/'
const goliatLocalHost = 'http://localhost:3001/'

const win = new BrowserWindow({ width: 800, height: 1500 })

// win.webContents.openDevTools()

const loadOptions = { extraHeaders: 'skip_zrok_interstitial: 1\n' }
win.loadURL(goliatHost, loadOptions)

// const menu = Menu.buildFromTemplate([
//   {
//     label: 'my custom menu',
//     submenu: [
//       { role: 'copy' },
//       { role: 'paste' },
//       {
//         label: 'Learn More',
//         click: async () => {
//           await shell.openExternal('https://electronjs.org')
//         }
//       }

//     ]
//   }
// ])
// win.setMenu(menu)

// const cookie = { url: '.goliatt.shares.zrok.io', name: 'zrok_interstitial', value: '1' }
// session.defaultSession.cookies.set(cookie).then(
//   () => {
//     console.log("cookie set")
//   },
//   (error) => {
//     console.error(error)
//   }
// )

// win.webContents.session.cookies.set(cookie).then(
//   () => {
//     console.log("cookie set2")
//   },
//   (error) => {
//     console.error(error)
//   }
// )

const template = [
  ...(process.platform === 'darwin' ? [{ role: 'appMenu' }] : []),
  {
    role: 'fileMenu',
    submenu: [
      {
        label: 'goliatt host',
        click: () => {
          win.loadURL(goliatHost, loadOptions)
        }
      },
      {
        label: 'localhost',
        click: () => {
          win.loadURL(goliatLocalHost, loadOptions)
        }
      },
    ]
  },
  { role: 'editMenu' },
  { role: 'viewMenu' },
  { role: 'windowMenu' },
  // {
  //   role: 'help',
  //   submenu: [
  //     {
  //       label: 'Learn More',
  //       click: async () => {
  //         await shell.openExternal('https://electronjs.org')
  //       }
  //     }
  //   ]
  // }
]

const menu = Menu.buildFromTemplate(template)
Menu.setApplicationMenu(menu)

// const contents = win.webContents
// console.log(contents)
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
