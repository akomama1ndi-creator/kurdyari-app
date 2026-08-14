import { collection, query, orderBy, onSnapshot } from 'firebase/firestore';
import { db } from './firebase';

export function subscribeToFeatured(onData, onError) {
  const q = query(collection(db, 'featured'), orderBy('createdAt', 'desc'));
  return onSnapshot(
    q,
    (snap) => {
      const items = snap.docs.map((d) => {
        const data = d.data();
        return {
          id: d.id,
          competition: data.competition || '',
          homeTeam: data.homeTeam || '',
          awayTeam: data.awayTeam || '',
          matchTime: data.matchTime || '',
          image: data.imageUrl || null,
          note: data.note || '',
        };
      });
      onData(items);
    },
    (err) => onError && onError(err)
  );
}
