import ProfileCard from "./components/ProfileCard";
import SkillsList from "./components/SkillsList";

export default function Home() {
  return (
    <main className="container">
      <ProfileCard />
      <SkillsList />
    </main>
  );
}
