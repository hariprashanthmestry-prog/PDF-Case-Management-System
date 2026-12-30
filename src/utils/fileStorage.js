const DATABASE_NAME = "taxsutra-file-storage";
const DATABASE_VERSION = 1;
const FILES_STORE = "files";

const openDatabase = () =>
  new Promise((resolve, reject) => {
    const request = indexedDB.open(DATABASE_NAME, DATABASE_VERSION);

    request.onupgradeneeded = () => {
      request.result.createObjectStore(FILES_STORE, { keyPath: "id" });
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });

export const saveFiles = async (files, fileType) => {
  const database = await openDatabase();
  try {
    await new Promise((resolve, reject) => {
      const transaction = database.transaction(FILES_STORE, "readwrite");
      const store = transaction.objectStore(FILES_STORE);
      for (const file of files) {
        store.put({
          id: crypto.randomUUID(),
          name: file.name,
          type: fileType,
          size: file.size,
          lastModified: file.lastModified,
          uploadedAt: new Date().toISOString(),
          blob: file,
        });
      }
      transaction.oncomplete = resolve;
      transaction.onerror = () => reject(transaction.error);
      transaction.onabort = () => reject(transaction.error);
    });
  } finally {
    database.close();
  }
};

export const readFiles = async () => {
  const database = await openDatabase();
  try {
    return await new Promise((resolve, reject) => {
      const request = database
        .transaction(FILES_STORE, "readonly")
        .objectStore(FILES_STORE)
        .getAll();
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  } finally {
    database.close();
  }
};
