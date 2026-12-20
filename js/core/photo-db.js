const DB_NAME = 'aura_lut_photos_db';
const DB_VERSION = 1;
const STORE_NAME = 'photos';

function openPhotoDb() {
	return new Promise((resolve, reject) => {
		if (typeof indexedDB === 'undefined') {
			reject(new Error('IndexedDB unavailable'));
			return;
		}
		const req = indexedDB.open(DB_NAME, DB_VERSION);
		req.onupgradeneeded = () => {
			const db = req.result;
			if (!db.objectStoreNames.contains(STORE_NAME)) {
				db.createObjectStore(STORE_NAME, { keyPath: 'sig' });
			}
		};
		req.onsuccess = () => resolve(req.result);
		req.onerror = () => reject(req.error);
	});
}

export async function saveAllPhotosToDb(photoRecords) {
	try {
		const db = await openPhotoDb();
		const tx = db.transaction(STORE_NAME, 'readwrite');
		const store = tx.objectStore(STORE_NAME);
		store.clear();
		photoRecords.forEach((rec, idx) => {
			store.put({ ...rec, order: idx });
		});
		await new Promise((res, rej) => {
			tx.oncomplete = () => res();
			tx.onerror = () => rej(tx.error);
		});
		db.close();
	} catch (e) {}
}

export async function loadAllPhotosFromDb() {
	try {
		const db = await openPhotoDb();
		const tx = db.transaction(STORE_NAME, 'readonly');
		const store = tx.objectStore(STORE_NAME);
		const req = store.getAll();
		const items = await new Promise((res, rej) => {
			req.onsuccess = () => res(req.result || []);
			req.onerror = () => rej(req.error);
		});
		db.close();
		if (!Array.isArray(items)) return [];
		return items.sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
	} catch (e) {
		return [];
	}
}

export async function clearPhotosDb() {
	try {
		const db = await openPhotoDb();
		const tx = db.transaction(STORE_NAME, 'readwrite');
		tx.objectStore(STORE_NAME).clear();
		await new Promise((res, rej) => {
			tx.oncomplete = () => res();
			tx.onerror = () => rej(tx.error);
		});
		db.close();
	} catch (e) {}
}
