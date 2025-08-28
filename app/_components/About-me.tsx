import { Geist, Lato } from "next/font/google";
import { Container } from "./Container";
import Image from "next/image";

const geist = Geist({ subsets: ["latin"] });
const lato = Lato({ weight: "400", subsets: ["latin"] });

export function Aboutme() {
  return (
    <Container size id="about" className="relative">
      <h1
        className={`${geist.className} text-center text-4xl font-bold text-white lg:mb-25 lg:text-5xl`}
      >
        Sobre mim
      </h1>

      <div className="flex w-full flex-col items-center justify-between gap-10 md:flex-row">
        {/* Foto quadrada */}
        <figure className="relative hidden md:block">
          <div className="relative h-[480px] w-[360px] overflow-hidden shadow-xl">
            <Image
              src="/igorfeleonel.svg"
              alt="Foto do Igor Felipe"
              fill
              className="h-full w-full object-cover"
            />
          </div>
        </figure>

        {/* Texto */}
        <p
          className={`${lato.className} text-primary text-left text-base/[130%] font-medium md:w-1/2 lg:text-xl/[130%]`}
        >
          Minha paixão pela tecnologia nasce da curiosidade: uma vontade de
          entender profundamente como as coisas funcionam para, então criar
          soluções escaláveis e creatividade é um site online para o seu negócio
          online que realmente ajudam as pessoas no seu dia a dia
          <br />
          <br />
          Minha jornanda na área da tecnologia começou com o desenvolvimento,
          durante o meu ensino médio, onde rapidamente me apaixonei pelo o
          universo do front-end. Com o tempo, percebi que um bom código não era
          o suficiente: eu sentia a necessidade de criar interfaces na web em
          que fossem não apenas funcionais, mas também intuitivas e visualmente
          agradáveis para outras pesssoas. Foi essa busca pela a excelência que
          me levou a mergulhar no mundo do front-end. Desde então, venho me
          aprimorando constantemente
          <br />
          <br />
        </p>
      </div>
    </Container>
  );
}
