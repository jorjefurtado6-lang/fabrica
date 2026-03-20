import { ArrowRight, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Noticias() {
  const news = [
    {
      id: 1,
      title: 'Fábrica de Cultura Iguape abre 200 vagas para cursos no 2º semestre',
      date: '15 de Março de 2026',
      category: 'Cursos',
      image: 'https://picsum.photos/seed/news1/800/500',
      summary: 'As inscrições começam na próxima segunda-feira e podem ser feitas presencialmente ou pelo site. Há opções para crianças, jovens e adultos em diversas linguagens artísticas.',
      featured: true
    },
    {
      id: 2,
      title: 'Festival de Cultura Caiçara reúne mais de 5 mil pessoas',
      date: '10 de Março de 2026',
      category: 'Eventos',
      image: 'https://picsum.photos/seed/news2/600/400',
      summary: 'O evento contou com apresentações de fandango, oficinas de artesanato e culinária típica, celebrando as tradições locais.',
      featured: false
    },
    {
      id: 3,
      title: 'Nova biblioteca comunitária é inaugurada na unidade',
      date: '05 de Março de 2026',
      category: 'Institucional',
      image: 'https://picsum.photos/seed/news3/600/400',
      summary: 'Espaço conta com mais de 2 mil títulos e computadores com acesso à internet para pesquisa e estudo.',
      featured: false
    },
    {
      id: 4,
      title: 'Alunos de audiovisual lançam documentário sobre o Rio Ribeira',
      date: '28 de Fevereiro de 2026',
      category: 'Projetos',
      image: 'https://picsum.photos/seed/news4/600/400',
      summary: 'O curta-metragem foi produzido inteiramente pelos aprendizes durante a oficina de férias e será exibido no cinema local.',
      featured: false
    },
    {
      id: 5,
      title: 'Edital para oficineiros 2026: inscrições prorrogadas',
      date: '20 de Fevereiro de 2026',
      category: 'Oportunidades',
      image: 'https://picsum.photos/seed/news5/600/400',
      summary: 'Profissionais de arte e cultura têm até o dia 30 para enviar suas propostas de oficinas para o próximo ano letivo.',
      featured: false
    },
    {
      id: 6,
      title: 'Fábrica de Cultura recebe prêmio de acessibilidade',
      date: '15 de Fevereiro de 2026',
      category: 'Institucional',
      image: 'https://picsum.photos/seed/news6/600/400',
      summary: 'A unidade de Iguape foi reconhecida pelas adaptações físicas e pela oferta de cursos com intérprete de Libras.',
      featured: false
    }
  ];

  const featuredNews = news.find(n => n.featured);
  const regularNews = news.filter(n => !n.featured);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-10">
        <h1 className="text-4xl font-bold text-slate-900 tracking-tight mb-4">Notícias</h1>
        <p className="text-lg text-slate-600 max-w-3xl">
          Fique por dentro das novidades, projetos e ações da Fábrica de Cultura Iguape.
        </p>
      </div>

      {/* Featured News */}
      {featuredNews && (
        <div className="mb-16 group cursor-pointer">
          <div className="relative rounded-3xl overflow-hidden bg-slate-900 aspect-[2/1] md:aspect-[2.5/1]">
            <img 
              src={featuredNews.image} 
              alt={featuredNews.title} 
              className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />
            <div className="absolute bottom-0 left-0 p-6 md:p-10 w-full md:w-3/4">
              <div className="flex items-center gap-3 mb-4">
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-blue-500 text-white uppercase tracking-wider">
                  {featuredNews.category}
                </span>
                <span className="flex items-center gap-1 text-sm text-slate-300 font-medium">
                  <Calendar className="w-4 h-4" /> {featuredNews.date}
                </span>
              </div>
              <h2 className="text-2xl md:text-4xl font-bold text-white mb-4 leading-tight group-hover:text-blue-300 transition-colors">
                {featuredNews.title}
              </h2>
              <p className="text-slate-200 text-base md:text-lg line-clamp-2 md:line-clamp-3 mb-6 max-w-2xl">
                {featuredNews.summary}
              </p>
              <Link to={`/noticias/${featuredNews.id}`} className="inline-flex items-center gap-2 text-white font-medium hover:text-blue-400 transition-colors">
                Ler matéria completa <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Categories Filter (Simple) */}
      <div className="flex flex-wrap gap-2 mb-10">
        <button className="px-4 py-2 rounded-full bg-slate-900 text-white text-sm font-medium">Todas</button>
        {['Cursos', 'Eventos', 'Institucional', 'Projetos', 'Oportunidades'].map(cat => (
          <button key={cat} className="px-4 py-2 rounded-full bg-slate-100 text-slate-700 text-sm font-medium hover:bg-slate-200 transition-colors">
            {cat}
          </button>
        ))}
      </div>

      {/* Regular News Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {regularNews.map((item) => (
          <div key={item.id} className="group flex flex-col bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-lg transition-all duration-300">
            <div className="aspect-video relative overflow-hidden bg-slate-100">
              <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
              <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-[10px] font-bold text-slate-900 uppercase tracking-wider">
                {item.category}
              </div>
            </div>
            <div className="p-6 flex flex-col flex-grow">
              <div className="flex items-center gap-2 text-xs text-slate-500 mb-3 font-medium">
                <Calendar className="w-3.5 h-3.5" /> {item.date}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-blue-600 transition-colors line-clamp-2">
                {item.title}
              </h3>
              <p className="text-slate-600 mb-6 line-clamp-3 text-sm">
                {item.summary}
              </p>
              <div className="mt-auto pt-4 border-t border-slate-100">
                <Link to={`/noticias/${item.id}`} className="inline-flex items-center gap-1 text-blue-600 font-medium text-sm hover:text-blue-700 transition-colors">
                  Ler mais <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination (Visual only) */}
      <div className="mt-16 flex justify-center">
        <nav className="flex items-center gap-2">
          <button className="p-2 rounded-lg border border-slate-200 text-slate-400 cursor-not-allowed">Anterior</button>
          <button className="w-10 h-10 rounded-lg bg-blue-600 text-white font-medium">1</button>
          <button className="w-10 h-10 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 font-medium">2</button>
          <button className="w-10 h-10 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 font-medium">3</button>
          <span className="text-slate-400">...</span>
          <button className="p-2 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50">Próxima</button>
        </nav>
      </div>
    </div>
  );
}
