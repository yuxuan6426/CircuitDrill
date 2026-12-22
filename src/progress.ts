// localStorage has no compare-and-swap primitive. Check the last observed
// snapshot immediately before each write to detect stale tabs or a reset.
export type Snapshot = string | null | undefined;
type Store = Pick<Storage, "getItem" | "setItem" | "removeItem">;
export function writeIfCurrent(
  store: Store,
  key: string,
  seen: Snapshot,
  next: string | null,
) {
  if (seen === undefined)
    throw Error("无法读取本地存储，请先导出当前数据并检查浏览器设置。");
  if (store.getItem(key) !== seen)
    throw Error(
      "其他窗口已更改学习记录。本页内容只保留在内存中，请先导出当前数据，再刷新页面。",
    );
  if (next === null) store.removeItem(key);
  else store.setItem(key, next);
  return next;
}
export function describeSaveError(e: unknown) {
  if (e instanceof DOMException)
    return e.name === "QuotaExceededError"
      ? "本地空间不足，请立即导出当前数据。"
      : "无法访问本地存储，请先导出当前数据并检查浏览器设置。";
  return e instanceof Error ? e.message : "保存失败，请导出备份。";
}
