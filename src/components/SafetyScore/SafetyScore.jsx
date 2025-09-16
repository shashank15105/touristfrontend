import React, { useRef, useEffect } from 'react';
import styles from './SafetyScore.module.css';

export default function SafetyScore({ score }) {
  const barFillRef = useRef();

  useEffect(() => {
    if (barFillRef.current) {
      barFillRef.current.style.width = `${score}%`;
    }
  }, [score]);

  const getColorClass = () => {
    if (score >= 80) return styles.green;
    if (score >= 60) return styles.yellow;
    return styles.red;
  };

  return (
    <div className={styles.scoreCard}>
      <h3>Tourist Safety Score</h3>
      <div className={`${styles.scoreValue} ${getColorClass()}`}>
        {score}
      </div>
      <div className={styles.barBackground}>
        <div
          className={styles.barFill}
          ref={barFillRef}
        ></div>
      </div>
    </div>
  );
}
