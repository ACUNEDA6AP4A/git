/** H5 下 chooseImage 常返回 blob: URL，刷新后失效；转为 data URL 便于本地持久化 */

export async function ensurePersistableImage(src: string): Promise<string> {
  if (!src || !src.startsWith('blob:')) {
    return src
  }
  if (typeof fetch === 'undefined') {
    return src
  }
  try {
    const blob = await (await fetch(src)).blob()
    return await new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.onload = () => resolve((reader.result as string) || src)
      reader.onerror = () => reject(reader.error)
      reader.readAsDataURL(blob)
    })
  } catch {
    return src
  }
}
