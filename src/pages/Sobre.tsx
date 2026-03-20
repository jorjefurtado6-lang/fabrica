import { CheckCircle2, Users, BookOpen, Music } from 'lucide-react';

export function Sobre() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-16 text-center max-w-3xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight mb-6">Sobre a Unidade Iguape</h1>
        <p className="text-xl text-slate-600 leading-relaxed">
          A Fábrica de Cultura Iguape é um espaço dedicado à formação, fruição e difusão cultural, 
          oferecendo atividades gratuitas para toda a comunidade do Vale do Ribeira.
        </p>
      </div>

      {/* Hero Image */}
      <div className="rounded-3xl overflow-hidden mb-20 shadow-xl">
        <img 
          src="https://hf.arq.br/wp-content/uploads/2024/04/slider-1536x768.png" 
          alt="Fachada da Fábrica de Cultura Iguape" 
          className="w-full h-auto object-cover aspect-[2/1] md:aspect-[3/1]"
          referrerPolicy="no-referrer"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20">
        <div>
          <h2 className="text-3xl font-bold text-slate-900 mb-6">Nossa Missão</h2>
          <p className="text-lg text-slate-600 mb-6 leading-relaxed">
            A Fábrica de Cultura Iguape tem como missão democratizar o acesso à arte e à cultura, 
            promovendo a inclusão social e o desenvolvimento humano através de atividades formativas 
            e de difusão cultural.
          </p>
          <p className="text-lg text-slate-600 leading-relaxed">
            Acreditamos que a cultura é um direito fundamental e uma ferramenta poderosa de 
            transformação social. Por isso, todas as nossas atividades são 100% gratuitas e 
            abertas a todos os públicos, com foco especial em crianças e jovens.
          </p>
        </div>
        
        <div className="bg-slate-50 p-8 rounded-2xl border border-slate-200">
          <h3 className="text-2xl font-bold text-slate-900 mb-6">O que oferecemos</h3>
          <ul className="space-y-4">
            {[
              'Ateliês e Trilhas regulares de longa duração em diversas linguagens artísticas.',
              'Oficinas de curta duração e workshops intensivos.',
              'Programação cultural diversificada com shows, teatro e dança.',
              'Estúdios de gravação de áudio e vídeo abertos à comunidade.',
              'Biblioteca com acervo focado em artes e literatura.',
              'Espaços de convivência e acesso livre à internet.'
            ].map((item, index) => (
              <li key={index} className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-blue-500 shrink-0 mt-0.5" />
                <span className="text-slate-700">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Impact Stats */}
      <div className="bg-fabrica-gradient rounded-3xl p-10 md:p-16 text-white mb-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 text-center">
          <div>
            <div className="flex justify-center mb-4">
              <Users className="w-10 h-10 text-white/80" />
            </div>
            <div className="text-4xl font-bold mb-2">+5.000</div>
            <div className="text-white/80 font-medium">Atendimentos mensais</div>
          </div>
          <div>
            <div className="flex justify-center mb-4">
              <BookOpen className="w-10 h-10 text-white/80" />
            </div>
            <div className="text-4xl font-bold mb-2">45</div>
            <div className="text-white/80 font-medium">Ateliês e Trilhas regulares</div>
          </div>
          <div>
            <div className="flex justify-center mb-4">
              <Music className="w-10 h-10 text-white/80" />
            </div>
            <div className="text-4xl font-bold mb-2">+120</div>
            <div className="text-white/80 font-medium">Eventos por ano</div>
          </div>
          <div>
            <div className="flex justify-center mb-4">
              <CheckCircle2 className="w-10 h-10 text-white/80" />
            </div>
            <div className="text-4xl font-bold mb-2">100%</div>
            <div className="text-white/80 font-medium">Gratuito</div>
          </div>
        </div>
      </div>

      {/* Espaços */}
      <div>
        <h2 className="text-3xl font-bold text-slate-900 mb-10 text-center">Nossos Espaços</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { name: 'Teatro', desc: 'Capacidade para 250 pessoas, equipado com som e luz profissionais.', img: 'https://picsum.photos/seed/teatro-espaco/400/300' },
            { name: 'Estúdio de Áudio', desc: 'Estrutura completa para gravação, mixagem e masterização.', img: 'https://picsum.photos/seed/estudio/400/300' },
            { name: 'Ateliês de Artes', desc: 'Salas amplas e equipadas para artes visuais, dança e música.', img: 'https://picsum.photos/seed/atelie/400/300' }
          ].map((espaco, i) => (
            <div key={i} className="rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-sm hover:shadow-md transition-shadow">
              <img src={espaco.img} alt={espaco.name} className="w-full aspect-video object-cover" referrerPolicy="no-referrer" />
              <div className="p-6">
                <h3 className="text-xl font-bold text-slate-900 mb-2">{espaco.name}</h3>
                <p className="text-slate-600">{espaco.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
