import { app, type BrowserWindow, Menu, nativeImage, Tray } from 'electron'

import iconPath from '../../build/icon.png?asset'

const TRAY_ICON_SIZE = 32

/** Brings the window back from the tray (or the dock), whichever way it was hidden. */
export const showWindow = (window: BrowserWindow): void => {
  if (window.isMinimized()) window.restore()
  window.show()
  window.focus()
}

/**
 * The tray icon that brings a hidden window back. Its menu's texts come from the system (`quit` role) and the
 * app's name, so no string needs translating. The caller keeps the returned Tray alive (a collected one vanishes).
 */
export const createTray = (onShow: () => void): Tray => {
  const tray = new Tray(
    nativeImage.createFromPath(iconPath).resize({ width: TRAY_ICON_SIZE })
  )
  tray.setToolTip(app.getName())
  tray.setContextMenu(
    Menu.buildFromTemplate([
      { label: app.getName(), click: onShow },
      { type: 'separator' },
      { role: 'quit' }
    ])
  )
  tray.on('click', onShow)
  return tray
}
