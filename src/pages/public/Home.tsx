import PublicLayout from "../../components/public/PublicLayout";
import Hero from "../../components/public/Hero";
import CategoryShowcase from "../../components/public/CategoryShowcase";

export default function Home() {
  return (
    <PublicLayout>
      <Hero />
      <CategoryShowcase />
    </PublicLayout>
  );
}