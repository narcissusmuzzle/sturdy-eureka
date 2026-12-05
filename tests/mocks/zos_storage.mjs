globalThis.__LS = globalThis.__LS || {}
// globalThis.__LS_MODE: 'throw' — запись бросает ошибку (память полна); 'drop' — запись очередей (qsl6) молча не доходит до хранилища
export class LocalStorage {
  getItem(k, d) { return k in globalThis.__LS ? globalThis.__LS[k] : d }
  setItem(k, v) {
    const m = globalThis.__LS_MODE
    if (m === 'throw') throw new Error('storage full')
    if (m === 'drop' && k === 'qsl6') return
    globalThis.__LS[k] = v
  }
}
