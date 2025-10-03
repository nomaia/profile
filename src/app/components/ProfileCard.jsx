import styles from "../styles/ProfileCard.module.css";

export default function ProfileCard() {
  return (
    <div className={styles.card}>
      <img
        src="/images/foto-perfil.jpg"
        alt="Foto de perfil"
        className={styles.avatar}
      />
      <h2><strong>Bruno Maia</strong></h2>
      <p>Professor e Coordenador de Web Design</p>
      <p>Especialista em Next.js, React Native e UX/UI</p>
      <nav>
        <a href="https://www.linkedin.com/in/profbrunomaia/" target="_blank"><strong>Linkedin</strong></a> |                 <a href="http://wa.me/5511999943996" target="_blank"><strong>Whatsapp</strong></a> 
      </nav>
    </div>
  );
}
