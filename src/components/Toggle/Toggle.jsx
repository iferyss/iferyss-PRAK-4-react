import React, { useMemo, useState } from 'react';
import styles from './Toggle.module.css';

/**
 * Кастомный переключатель (чекбокс).
 *
 * Пропсы:
 * - trackOffColor / trackOnColor — цвет "дорожки" в выкл/вкл состоянии
 * - thumbOffColor / thumbOnColor — цвет кружочка в выкл/вкл состоянии
 * - duration — время анимации (число → миллисекунды, строка → любое значение CSS, например "0.2s" или "150ms")
 */
const Toggle = ({
  trackOffColor = '#d0d0d0',
  trackOnColor = '#222222',
  thumbOffColor = '#ffffff',
  thumbOnColor = '#000000',
  duration = 250,
  defaultChecked = false,
  onChange,
}) => {
  const [checked, setChecked] = useState(defaultChecked);

  const handleChange = (event) => {
    const nextValue = event.target.checked;
    setChecked(nextValue);
    if (typeof onChange === 'function') {
      onChange(nextValue);
    }
  };

  // duration: number → миллисекунды; string → как есть (например "0.3s" / "300ms")
  const transitionDuration = useMemo(() => {
    if (typeof duration === 'number') {
      return `${duration}ms`;
    }
    return duration;
  }, [duration]);

  // Используем CSS‑переменные, чтобы логику цветов и времени хранить в JS,
  // а сами стили — в CSS.
  const rootStyle = {
    '--track-color': checked ? trackOnColor : trackOffColor,
    '--thumb-color': checked ? thumbOnColor : thumbOffColor,
    '--toggle-duration': transitionDuration,
  };

  return (
    <label className={styles.toggle} style={rootStyle}>
      <input
        type="checkbox"
        className={styles.input}
        checked={checked}
        onChange={handleChange}
      />
      <span className={styles.track}>
        <span className={styles.thumb} data-checked={checked} />
      </span>
    </label>
  );
};

export default Toggle;