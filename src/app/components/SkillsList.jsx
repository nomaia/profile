import styles from "../styles/SkillsList.module.css";

export default function SkillsList() {
  const skills = ["Next.js", "React Native", "UI/UX", "FastAPI"];

  return (
    <div>
      <h3>Minhas Habilidades</h3>
      <ul className={styles.list}>
        {skills.map((skill, index) => (
          <li key={index} className={styles.item}>{skill}</li>
        ))}
      </ul>
    </div>
  );
}
