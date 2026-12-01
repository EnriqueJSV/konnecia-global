import Header from "@/components/layout/Header";
import Hero from "@/components/home/Hero";
import Beneficios from "@/components/home/Beneficios";

export default function Home(){
  return(
    <>
      <Header />

      <main className="w-full">
        <Hero />
        <Beneficios />
      </main>
    </>
  );
}