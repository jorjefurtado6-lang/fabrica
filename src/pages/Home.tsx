import { ArrowRight, Calendar, Clock, MapPin, Users, Newspaper } from 'lucide-react';
import { Link } from 'react-router-dom';

const newsItems = [
  {
    id: 1,
    date: '21 Mar 2026',
    title: 'CORRENTEZA: SARAU MULHERES VIVAS – COM EQUIPE BIBLIOTECA',
    excerpt: 'COM EQUIPE DE BIBLIOTECA',
    image: 'https://www.fabricasdecultura.org.br/wp-content/uploads/2026/01/2026.01.20_CORRENTEZA-SARAU-MULHERES-VIVAS_CRED-CANVA-IMAGE-CREATOR.jpg'
  },
  {
    id: 2,
    date: '21 Mar 2026',
    title: '1º ANO DE CANTOS DO RIBEIRA NO ROCIO – 5ª EDIÇÃO',
    excerpt: 'Local: Av. Nossa Sra. do Rocio, s/n, Passarela, Trapiche, Seringueira - Rocio',
    image: 'https://www.fabricasdecultura.org.br/wp-content/uploads/2026/02/Captura-de-tela-2026-02-09-153611.png'
  },
  {
    id: 3,
    date: '01 Abr 2026',
    title: 'QUAL A MENTIRA DA VEZ? – COM EQUIPE BIBLIOTECA',
    excerpt: 'COM EQUIPE DE BIBLIOTECA',
    image: 'https://www.fabricasdecultura.org.br/wp-content/uploads/2026/03/2026.02.26_QUAL-A-MENTIRA-DA-VEZ_CRED-GEMINI-IMAGE-CREATOR.jpg'
  }
];

export function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative bg-slate-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-blue-900/40 mix-blend-multiply z-0" />
        <div className="absolute inset-0 opacity-30 z-0">
          <img 
            src="https://hf.arq.br/wp-content/uploads/2024/04/slider-1-1.png" 
            alt="Fábrica de Cultura Iguape" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 leading-tight">
              Fábrica de Cultura <span className="text-yellow-400">4.0</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-200 mb-10 max-w-2xl leading-relaxed">
              Cursos, oficinas, eventos e experiências culturais para a comunidade de Iguape. Tudo gratuito.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                to="/programacao" 
                className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-lg text-white bg-blue-600 hover:bg-blue-700 transition-colors shadow-sm"
              >
                Ver programação
              </Link>
              <Link 
                to="/cursos" 
                className="inline-flex items-center justify-center px-6 py-3 border border-slate-300 text-base font-medium rounded-lg text-white hover:bg-slate-800 transition-colors"
              >
                Ver Ateliês e Trilhas
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Faixa de utilidade rápida */}
      <section className="bg-fabrica-gradient text-white py-4 shadow-md z-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm font-medium">
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 opacity-80" />
              <span>Terça a Sexta até 19h | Sáb até 17h</span>
            </div>
            <div className="hidden md:block w-px h-4 bg-white/30" />
            <div className="flex items-center gap-2">
              <MapPin className="w-5 h-5 opacity-80" />
              <span>R. XV de Novembro, 522</span>
            </div>
            <div className="hidden md:block w-px h-4 bg-white/30" />
            <div className="flex items-center gap-2">
              <Link to="/como-chegar" className="underline underline-offset-2 hover:text-white/80 transition-colors">
                Como chegar
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Agenda em destaque */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 tracking-tight">O que acontece hoje</h2>
              <p className="mt-2 text-slate-600">Destaques da nossa programação cultural.</p>
            </div>
            <Link to="/programacao" className="hidden sm:flex items-center gap-1 text-blue-600 font-medium hover:text-blue-700 transition-colors">
              Ver agenda completa <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Event Card 1 */}
            <Link to="/programacao/1" className="group flex flex-col bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-lg transition-all duration-300">
              <div className="aspect-video relative overflow-hidden bg-slate-100">
                <img src="https://picsum.photos/seed/teatro/600/400" alt="Teatro" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-slate-900 uppercase tracking-wider">
                  Teatro
                </div>
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex items-center gap-4 text-sm text-slate-500 mb-3">
                  <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> Hoje</span>
                  <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> 15:00</span>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
                  Espetáculo: Contos de Iguape
                </h3>
                <p className="text-slate-600 mb-6 line-clamp-2">
                  Uma viagem pelas lendas e histórias da nossa região, contada através de teatro de bonecos.
                </p>
                <div className="mt-auto flex items-center justify-between">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                    Livre
                  </span>
                  <span className="text-sm font-medium text-blue-600">Gratuito</span>
                </div>
              </div>
            </Link>

            {/* Event Card 2 */}
            <Link to="/programacao/2" className="group flex flex-col bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-lg transition-all duration-300">
              <div className="aspect-video relative overflow-hidden bg-slate-100">
                <img src="https://picsum.photos/seed/musica/600/400" alt="Música" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-slate-900 uppercase tracking-wider">
                  Música
                </div>
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex items-center gap-4 text-sm text-slate-500 mb-3">
                  <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> Sábado</span>
                  <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> 19:00</span>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
                  Roda de Choro na Praça
                </h3>
                <p className="text-slate-600 mb-6 line-clamp-2">
                  Apresentação dos alunos da oficina de música com clássicos do choro brasileiro.
                </p>
                <div className="mt-auto flex items-center justify-between">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                    Livre
                  </span>
                  <span className="text-sm font-medium text-blue-600">Gratuito</span>
                </div>
              </div>
            </Link>

            {/* Event Card 3 */}
            <Link to="/programacao/3" className="group flex flex-col bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-lg transition-all duration-300">
              <div className="aspect-video relative overflow-hidden bg-slate-100">
                <img src="https://picsum.photos/seed/danca/600/400" alt="Dança" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-slate-900 uppercase tracking-wider">
                  Dança
                </div>
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex items-center gap-4 text-sm text-slate-500 mb-3">
                  <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> Domingo</span>
                  <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> 16:00</span>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
                  Apresentação de Fandango Caiçara
                </h3>
                <p className="text-slate-600 mb-6 line-clamp-2">
                  Celebração da cultura tradicional caiçara com grupos locais convidados.
                </p>
                <div className="mt-auto flex items-center justify-between">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                    Livre
                  </span>
                  <span className="text-sm font-medium text-blue-600">Gratuito</span>
                </div>
              </div>
            </Link>
          </div>
          
          <div className="mt-8 sm:hidden">
            <Link to="/programacao" className="flex items-center justify-center gap-2 w-full px-4 py-3 border border-slate-300 rounded-lg text-slate-700 font-medium hover:bg-slate-50 transition-colors">
              Ver agenda completa
            </Link>
          </div>
        </div>
      </section>

      {/* Ateliês e Trilhas em destaque */}
      <section className="py-16 lg:py-24 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-12 items-center">
            <div className="w-full md:w-1/3">
              <h2 className="text-3xl font-bold text-slate-900 tracking-tight mb-4">Ateliês e Trilhas</h2>
              <p className="text-slate-600 mb-8 text-lg">
                Descubra novas habilidades, expresse sua criatividade e conecte-se com a arte. Temos opções para todas as idades.
              </p>
              <Link to="/cursos" className="inline-flex items-center gap-2 px-6 py-3 bg-slate-900 text-white font-medium rounded-lg hover:bg-slate-800 transition-colors">
                Ver todos os Ateliês e Trilhas <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            
            <div className="w-full md:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Course Card 1 */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden">
                <div className="absolute top-0 right-0 w-2 h-full bg-fabrica-gradient" />
                <div className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 mb-4">
                  Inscrições Abertas
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">Iniciação Teatral</h3>
                <div className="space-y-2 mb-6">
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <Users className="w-4 h-4 text-slate-400" />
                    <span>Jovens de 12 a 17 anos</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <Clock className="w-4 h-4 text-slate-400" />
                    <span>Terças e Quintas, 14h às 17h</span>
                  </div>
                </div>
                <Link to="/cursos/1" className="text-blue-600 font-medium text-sm hover:text-blue-700 transition-colors">
                  Saiba como participar &rarr;
                </Link>
              </div>

              {/* Course Card 2 */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden">
                <div className="absolute top-0 right-0 w-2 h-full bg-fabrica-gradient" />
                <div className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 mb-4">
                  Inscrições Abertas
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">Violão Básico</h3>
                <div className="space-y-2 mb-6">
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <Users className="w-4 h-4 text-slate-400" />
                    <span>A partir de 18 anos</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <Clock className="w-4 h-4 text-slate-400" />
                    <span>Sábados, 09h às 12h</span>
                  </div>
                </div>
                <Link to="/cursos/2" className="text-blue-600 font-medium text-sm hover:text-blue-700 transition-colors">
                  Saiba como participar &rarr;
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feed de Notícias */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 tracking-tight flex items-center gap-3">
                <Newspaper className="w-8 h-8 text-blue-600" />
                Últimas Notícias
              </h2>
              <p className="mt-2 text-slate-600">Fique por dentro do que acontece na nossa unidade.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {newsItems.map((news) => (
              <article key={news.id} className="group cursor-pointer">
                <div className="aspect-[16/10] overflow-hidden rounded-2xl mb-4">
                  <img 
                    src={news.image} 
                    alt={news.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="flex items-center gap-2 text-xs font-semibold text-blue-600 uppercase tracking-wider mb-2">
                  <Calendar className="w-3 h-3" />
                  {news.date}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors line-clamp-2">
                  {news.title}
                </h3>
                <p className="text-slate-600 text-sm line-clamp-3 mb-4">
                  {news.excerpt}
                </p>
                <span className="text-sm font-bold text-slate-900 flex items-center gap-1 group-hover:gap-2 transition-all">
                  Ler mais <ArrowRight className="w-4 h-4" />
                </span>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter / Participe */}
      <section className="py-20 bg-fabrica-gradient text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4 tracking-tight">Fique por dentro de tudo</h2>
          <p className="text-white/90 mb-8 text-lg max-w-2xl mx-auto">
            Receba nossa programação semanal e avisos de abertura de inscrições para Ateliês e Trilhas diretamente no seu e-mail.
          </p>
          <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input 
              type="email" 
              placeholder="Seu melhor e-mail" 
              className="flex-grow px-4 py-3 rounded-lg bg-slate-800/50 border border-[#939393] text-[#e5dfdf] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-300"
              required
            />
            <button 
              type="submit" 
              className="px-6 py-3 bg-slate-900 text-white font-medium rounded-lg hover:bg-slate-800 transition-colors whitespace-nowrap"
            >
              Inscrever-se
            </button>
          </form>
          <p className="text-xs text-white/70 mt-4">
            Não enviamos spam. Você pode se descadastrar a qualquer momento.
          </p>
        </div>
      </section>
    </div>
  );
}
