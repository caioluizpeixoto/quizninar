
"use client";

import { useState, useMemo, useRef, KeyboardEvent } from 'react';
import Image from 'next/image';
import { ArrowRight, Loader2, Star } from 'lucide-react';
import { quizQuestions } from '@/lib/quiz-questions';
import { getRecommendations } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import type { RecommendationOutput } from '@/ai/flows/customized-recommendations';
import { useToast } from '@/hooks/use-toast';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import Autoplay from "embla-carousel-autoplay"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Input } from './ui/input';

type QuizState = 'in-progress' | 'loading' | 'completed';
type Answers = Record<string, string>;

const testimonials = [
    {
      quote: "Mudou nossas noites! Meu bebê agora dorme a noite toda e eu finalmente consigo descansar. Recomendo de olhos fechados!",
      name: "Juliana S.",
      avatar: "https://picsum.photos/seed/1/64/64"
    },
    {
      quote: "O método é simples e o app ajuda muito a organizar a rotina. Em uma semana já vimos uma diferença enorme no sono do nosso filho.",
      name: "Mariana P.",
      avatar: "https://picsum.photos/seed/2/64/64"
    },
    {
      quote: "Estava exausta e frustrada. O Ninar+ foi a luz no fim do túnel. Obrigada por devolverem minha paz e minhas noites de sono.",
      name: "Fernanda L.",
      avatar: "https://picsum.photos/seed/3/64/64"
    },
    {
      quote: "Finalmente um método que funciona de verdade, sem promessas milagrosas. É sobre rotina e entender o bebê. Perfeito!",
      name: "Carla A.",
      avatar: "https://picsum.photos/seed/4/64/64"
    },
    {
      quote: "Meu bebê está mais calmo e eu também. Saber o que esperar e ter um plano fez toda a diferença. Valeu muito a pena!",
      name: "Beatriz M.",
      avatar: "https://picsum.photos/seed/5/64/64"
    },
    {
      quote: "Eu não acreditava que seria possível, mas o Ninar+ superou todas as minhas expectativas. O suporte do app é fantástico.",
      name: "Larissa C.",
      avatar: "https://picsum.photos/seed/6/64/64"
    },
    {
      quote: "Se você está sofrendo com o sono do seu bebê, não pense duas vezes. Esse método salvou nossa família do caos.",
      name: "Renata G.",
      avatar: "https://picsum.photos/seed/7/64/64"
    }
  ];

  const faqItems = [
    {
      question: "O método Ninar+ é seguro para o meu bebê?",
      answer: "Sim, totalmente seguro. O Ninar+ foi desenvolvido com base em recomendações de especialistas em sono infantil e pediatras. Nosso foco é criar uma rotina saudável e previsível que respeita o desenvolvimento natural do bebê, sem utilizar técnicas de 'choro controlado' (cry it out)."
    },
    {
      question: "A partir de qual idade posso começar a usar o Ninar+?",
      answer: "O método pode ser adaptado para bebês desde o nascimento até os 2 anos de idade. O aplicativo oferece orientações personalizadas para cada faixa etária, ajustando as rotinas de sono e alimentação conforme as necessidades de desenvolvimento do seu filho."
    },
    {
      question: "Quanto tempo leva para ver os resultados?",
      answer: "A maioria das famílias começa a notar uma melhora significativa na primeira semana de uso consistente. A chave do sucesso é a consistência. Em duas a três semanas, é comum que a rotina já esteja bem estabelecida e as noites de sono muito mais tranquilas."
    },
    {
      question: "Preciso seguir a rotina à risca todos os dias?",
      answer: "Entendemos que a vida com um bebê tem imprevistos. O Ninar+ oferece uma estrutura flexível. O objetivo é criar previsibilidade para o bebê, mas o aplicativo ajuda a fazer ajustes quando necessário, sem que você perca todo o progresso."
    },
    {
      question: "O que o aplicativo Ninar+ oferece exatamente?",
      answer: "O app é seu guia completo. Ele oferece planos de rotina diários personalizados, lembretes para sonos e mamadas, registro de atividades (sono, fraldas, alimentação), sons relaxantes (ruído branco) e uma base de conhecimento com dicas rápidas de nossos especialistas para lidar com os desafios mais comuns."
    }
  ];

export function Quiz() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [inputValue, setInputValue] = useState('');
  const [quizState, setQuizState] = useState<QuizState>('in-progress');
  const [result, setResult] = useState<RecommendationOutput | null>(null);
  const { toast } = useToast();
  const plugin = useRef(
    Autoplay({ delay: 3000, stopOnInteraction: true })
  )

  const progress = useMemo(() => {
    return ((currentQuestionIndex + 1) / quizQuestions.length) * 100;
  }, [currentQuestionIndex]);
  
  const currentQuestion = quizQuestions[currentQuestionIndex];

  const handleNext = async (answer?: string) => {
    const finalAnswer = answer ?? inputValue;
    if (!finalAnswer && (currentQuestion.type === 'text' || currentQuestion.type === 'number')) {
        toast({
            title: "Por favor, preencha o campo.",
            variant: "destructive"
        });
        return;
    }

    const newAnswers = { ...answers, [currentQuestion.key]: finalAnswer };
    setAnswers(newAnswers);
    setInputValue('');

    const isLastQuestion = currentQuestionIndex === quizQuestions.length - 1;

    if (isLastQuestion) {
      setQuizState('loading');
      const response = await getRecommendations(newAnswers as any);
      if (response.success) {
        setResult(response.data);
        setQuizState('completed');
      } else {
        toast({
          title: "Erro",
          description: response.error,
          variant: "destructive",
        });
        setQuizState('in-progress');
        setCurrentQuestionIndex(quizQuestions.length - 1); // Stay on last question
      }
    } else {
      setCurrentQuestionIndex(prev => prev + 1);
    }
  };

  const handleKeyPress = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      handleNext();
    }
  }


  const renderInputQuestion = () => (
    <div className="flex w-full max-w-sm items-center space-x-2 mx-auto">
        <Input 
            type={currentQuestion.type}
            placeholder="Digite aqui..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            className="bg-primary/20 border-primary/50 text-foreground"
            autoFocus
        />
        <Button 
            type="submit" 
            size="icon" 
            onClick={() => handleNext()}
            className="bg-accent text-accent-foreground hover:bg-accent/90"
        >
            <ArrowRight className="h-4 w-4" />
        </Button>
    </div>
  )

  return (
    <Card className="w-full shadow-lg border-secondary/50 backdrop-blur-sm bg-card/80">
      {quizState === 'in-progress' && (
        <>
          <CardHeader>
            <Progress value={progress} className="mb-4 h-2 bg-secondary" />
            <CardTitle className="font-headline text-2xl text-foreground">
              {currentQuestion.text}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {currentQuestion.type === 'radio' ? (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {currentQuestion.options?.map(option => (
                    <Button
                        key={option.value}
                        variant="outline"
                        size="lg"
                        className="h-auto min-h-14 whitespace-normal py-3 bg-primary/20 border-primary/50 text-foreground hover:bg-accent hover:text-accent-foreground hover:border-accent transition-colors duration-300"
                        onClick={() => handleNext(option.value)}
                    >
                        {option.text}
                    </Button>
                    ))}
                </div>
            ) : (
                renderInputQuestion()
            )}
            
          </CardContent>
        </>
      )}

      {quizState === 'loading' && (
        <CardContent className="flex flex-col items-center justify-center space-y-4 p-16">
          <Loader2 className="h-12 w-12 animate-spin text-accent" />
          <p className="font-headline text-lg text-muted-foreground">
            Analisando suas respostas...
          </p>
        </CardContent>
      )}

      {quizState === 'completed' && result && (
        <div className="animate-fade-in p-6">
            <CardHeader>
                <CardTitle className="font-headline text-2xl font-bold text-accent">
                💡 Resultado Personalizado para Você
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6 text-center">
            
            <p className="text-lg text-foreground/80 whitespace-pre-wrap">{result.recommendation}</p>
            <p className="text-lg text-foreground/80">
                Nosso método organiza a rotina do bebê, melhora o sono e devolve a tranquilidade para toda a família.
            </p>
            <p className="text-lg font-bold text-foreground">👉 Clique abaixo e comece agora a transformar suas noites:</p>
            <Button
                size="lg"
                className="w-full max-w-xs animate-glow bg-accent text-accent-foreground shadow-lg transition-shadow duration-300 hover:bg-accent/90 hover:shadow-accent"
                onClick={() => window.open('https://metodonina.carrinho.app/one-checkout/ocmtb/29445446', '_blank')}
            >
                Quero Começar Agora
            </Button>

            <div className="pt-8 space-y-4">
                <h3 className="font-headline text-xl font-bold text-foreground">O que dizem nossas clientes</h3>
                <Carousel
                    plugins={[plugin.current]}
                    className="w-full max-w-md mx-auto"
                    onMouseEnter={plugin.current.stop}
                    onMouseLeave={plugin.current.reset}
                    opts={{
                        loop: true,
                    }}
                >
                    <CarouselContent>
                    {testimonials.map((testimonial, index) => (
                        <CarouselItem key={index}>
                        <div className="p-1">
                            <Card className="bg-secondary/30 border-secondary/50">
                            <CardContent className="flex flex-col items-center justify-center p-6 space-y-4">
                                <Avatar>
                                    <AvatarImage src={testimonial.avatar} alt={testimonial.name} />
                                    <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                                </Avatar>
                                <div className="flex text-accent">
                                    {[...Array(5)].map((_, i) => <Star key={i} className="h-5 w-5 fill-current" />)}
                                </div>
                                <p className="text-sm text-center text-foreground/80 italic">"{testimonial.quote}"</p>
                                <span className="font-bold text-foreground">{testimonial.name}</span>
                            </CardContent>
                            </Card>
                        </div>
                        </CarouselItem>
                    ))}
                    </CarouselContent>
                    <CarouselPrevious className="text-foreground" />
                    <CarouselNext className="text-foreground" />
                </Carousel>
            </div>
            
            <div className="pt-8 text-left">
                <h3 className="font-headline text-xl font-bold text-foreground text-center mb-4">Dúvidas Frequentes</h3>
                <Accordion type="single" collapsible className="w-full">
                    {faqItems.map((item, index) => (
                        <AccordionItem value={`item-${index}`} key={index}>
                            <AccordionTrigger className="font-headline text-base text-left">{item.question}</AccordionTrigger>
                            <AccordionContent className="text-foreground/80">
                                {item.answer}
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            </div>

            </CardContent>
        </div>
      )}
    </Card>
  );
}
