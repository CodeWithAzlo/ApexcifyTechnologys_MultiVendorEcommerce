import React, { useEffect, useState } from 'react';

let pushFn = () => {};
export function pushToast(msg, type='info') {
  pushFn({ msg, type });
}

export default function ToastContainer() {
  const [toasts, setToasts] = useState([]);
  useEffect(() => { pushFn = (t) => setToasts(s => [...s, { id: Date.now(), ...t }]); }, []);
  useEffect(() => {
    if (!toasts.length) return;
    const timers = toasts.map(t => setTimeout(() => {
      setToasts(s => s.filter(x => x.id !== t.id));
    }, 4000));
    return () => timers.forEach(clearTimeout);
  }, [toasts]);
  return (
    <div className="toast-root">
      {toasts.map(t => <div key={t.id} className={`toast toast-${t.type}`}>{t.msg}</div>)}
    </div>
  );
}
