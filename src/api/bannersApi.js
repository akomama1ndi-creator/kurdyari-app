import { collection, query, orderBy, onSnapshot } from 'firebase/firestore';
import { db } from './firebase';

export function subscribeToBanners(onData, onError) {
  const q = query(collection(db, 'banners'), orderBy('createdAt', 'desc'));
  return onSnapshot(
    q,
    (snap) => {
      const items = snap.docs.map((d) => {
        const data = d.data();
        return {
          id: d.id,
          image: data.imageUrl,
          title: data.title || '',
          link: data.link || null,
        };
      });
      onData(items);
    },
    (err) => onError && onError(err)
  );
}
