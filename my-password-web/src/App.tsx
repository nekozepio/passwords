import { useState, useEffect } from 'react';
import seedrandom from 'seedrandom';
import styles from './App.module.css';

const ALFABET = '3FpmA1|}~[4qg\\d0.ySYHhN)k?"LowCvBz]aO&@(8$I6KZxu%2>ei9#\'7X^s_-T=WJ*{UDR5:bf+P/EV!rjcGM,n<`Qtl;'.split('');
const PASS_LEN = 32;

export default function App() {
  const [services, setServices] = useState<string[]>(() => 
    JSON.parse(localStorage.getItem('my-services') || '["Google", "GitHub"]')
  );
  const [seed, setSeed] = useState('');
  const [newName, setNewName] = useState('');
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    localStorage.setItem('my-services', JSON.stringify(services));
  }, [services]);

  const generatePass = (key: string) => {
    if (!seed) return '••••••••••••••••••••••••••••••••';
    const rng = seedrandom(seed + key);
    let alpha = [...ALFABET];
    for (let i = alpha.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [alpha[i], alpha[j]] = [alpha[j], alpha[i]];
    }
    return Array.from({ length: PASS_LEN }, () => alpha[Math.floor(rng() * alpha.length)]).join('');
  };

  const copy = (text: string) => {
    if (!seed) return;
    navigator.clipboard.writeText(text);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2000);
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Passwords</h1>
      </header>

      <section className={styles.card}>
        <input 
          type="password" 
          placeholder="Мастер-ключ (Seed)..." 
          value={seed}
          onChange={(e) => setSeed(e.target.value)}
          className={styles.input}
        />
      </section>

      <div className={styles.addBox}>
        <input 
          placeholder="Новый сервис" 
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          className={styles.input}
        />
        <button 
          onClick={() => { if(newName) {setServices([...services, newName]); setNewName('')} }} 
          className={styles.btnPrimary}
        >
          Добавить
        </button>
      </div>

      <div>
        {services.map((s, i) => {
          const pass = generatePass(s);
          return (
            <div key={i} className={styles.serviceItem}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                <strong style={{fontSize: '1.1rem'}}>{s}</strong>
                <button 
                  onClick={() => setServices(services.filter((_, idx) => idx !== i))} 
                  style={{color: '#ef4444', border: 'none', background: 'none', cursor: 'pointer'}}
                >
                  Удалить
                </button>
              </div>
              <div className={styles.passRow}>
                <div className={styles.passArea}>{pass}</div>
                <button 
                  onClick={() => copy(pass)} 
                  className={seed ? styles.btnCopy : styles.btnDisabled}
                >
                  {seed ? 'Копировать' : '---'}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {showToast && <div className={styles.toast}>✓ Пароль скопирован</div>}
    </div>
  );
}