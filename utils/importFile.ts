/** 读取用户选择的本地 JSON 文本（各端差异由 uni 封装） */

export function readTextFromChosenPath(path: string): Promise<string> {
  return new Promise((resolve, reject) => {
    if (!path) {
      reject(new Error('empty path'))
      return
    }
    // #ifdef H5
    if (path.startsWith('blob:') || path.startsWith('http')) {
      fetch(path)
        .then((r) => r.text())
        .then(resolve)
        .catch(reject)
      return
    }
    // #endif
    try {
      const fs = uni.getFileSystemManager()
      fs.readFile({
        filePath: path,
        encoding: 'utf8',
        success: (res) => {
          resolve(typeof res.data === 'string' ? res.data : String(res.data))
        },
        fail: reject
      })
    } catch (e) {
      reject(e)
    }
  })
}
