import Image from "next/image";
import LandingImage from "@/assets/main.svg";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Home() {
  return (
    <main>
      <header className="max-w-6xl mx-auto px-4 sm:px-8 py-6">
        <h1 className="text-green-500 text-2xl font-bold tracking-wid">
          Jobtracking <span className="text-amber-600">App</span>
        </h1>
      </header>
      <section className="max-w-6xl mx-auto px-4 sm:px-8 h-screen -mt-20 grid lg:grid-cols-[1fr_400px] items-center">
        <div className="space-y-4">
          <h1 className="capitalize text-4xl md:text-7xl font-bold">
            Track Your <span className="text-primary">Job Applications</span>
          </h1>
          <p className="text-muted-foreground leading-loose max-w-md mt-4">
            Stay organized and land your next role faster. Lorem ipsum dolor sit
            amet consectetur adipisicing elit. Aperiam deserunt porro adipisci
            minus et eaque consectetur blanditiis maxime ratione numquam
            delectus, magni dolores facilis nesciunt quas.
          </p>
          <Button asChild className="mt-4"><Link href="/add-job">Get Started</Link></Button>
        </div>

        <Image
          src={LandingImage}
          alt="Landing Image"
          className="hidden lg:block justify-self-end"
          width={400}
          height={400}
        />
      </section>
    </main>
  );
}
