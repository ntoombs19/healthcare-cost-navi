export async function clearAllKVData() {
  const keys = await window.spark.kv.keys()
  
  for (const key of keys) {
    await window.spark.kv.delete(key)
  }
  
  return keys.length
}
