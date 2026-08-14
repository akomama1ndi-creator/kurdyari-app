import { collection, query, orderBy, onSnapshot } from 'firebase/firestore';
import { db } from './firebase';

// Live-subscribes to the 'news' collection (same one the admin panel writes to),
// newest first. Calls onData every time it changes — including the first load.
// Returns an unsubscribe function; call it in a useEffect cleanup.
export function subscribeToNews(onData, onError) {
  const q = query(collection(db, 'news'), orderBy('createdAt', 'desc'));
  return onSnapshot(
    q,
    (snap) => {
      const items = snap.docs.map((d) => {
        const data = d.data();
        return {
          id: d.id,
          title: data.title || '',
          summary: data.summary || '',
          image: data.imageUrl || null,
          youtube: data.youtubeUrl || null,
          time: data.createdAt?.toDate ? formatRelative(data.createdAt.toDate()) : '',
        };
      });
      onData(items);
    },
    (err) => onError && onError(err)
  );
}

// Turns a Date into a short Sorani "x ago" label. Best-effort wording, same
// caveat as the rest of the app's Sorani text — happy to have it corrected.
function formatRelative(date) {
  const diffMs = Date.now() - date.getTime();
  const mins = Math.floor(diffMs / 60000);
  if (mins < 60) return `${mins} خولەک لەمەوپێش`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours} کاتژمێر لەمەوپێش`;
  const days = Math.floor(hours / 24);
  return `${days} ڕۆژ لەمەوپێش`;
}
