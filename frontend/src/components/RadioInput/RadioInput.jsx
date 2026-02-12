import styles from './RadioInput.module.css';

const RadioInput = ({ label, name, value, checked, onChange }) => {
  return (
    <label className={styles.label}>
      <input
        type='radio'
        name={name}
        value={value}
        checked={checked}
        onChange={onChange}
      />
      {label}
    </label>
  );
}

export default RadioInput;
