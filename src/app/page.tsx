import { Moon, Star } from 'lucide-react';
import { Quiz } from '@/components/quiz';

export default function Home() {
  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center bg-gradient-to-b from-[#0D1B2A] to-[#1B263B] p-4 sm:p-8">
      <div className="w-full max-w-2xl text-center">
        <header className="mb-8 flex flex-col items-center justify-center gap-4">
          <div className="relative">
            <Moon className="h-16 w-16 text-primary" />
            <Star className="absolute -right-1 -top-1 h-6 w-6 fill-accent text-accent" />
          </div>
          <h1 className="font-headline text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-foreground md:text-5xl">
            Ninar+
          </h1>
          <p className="text-muted-foreground">
            Descubra como podemos transformar suas noites de sono. Responda ao quiz e receba uma análise personalizada.
          </p>
        </header>
        <Quiz />
      </div>
    </main>
  );
}
