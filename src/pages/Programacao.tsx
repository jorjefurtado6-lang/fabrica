import { Calendar, Clock, Filter, MapPin, Search } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Programacao() {
  const events = [
    {
      id: 1,
      title: 'Espetáculo: Contos de Iguape',
      category: 'Teatro',
      date: 'Hoje',
      time: '15:00',
      location: 'Teatro da Fábrica',
      age: 'Livre',
      image: 'https://picsum.photos/seed/teatro/600/400',
      description: 'Uma viagem pelas lendas e histórias da nossa região, contada através de teatro de bonecos.'
    },
    {
      id: 2,
      title: 'Roda de Choro na Praça',
      category: 'Música',
      date: 'Sábado, 21/03',
      time: '19:00',
      location: 'Praça Externa',
      age: 'Livre',
      image: 'https://picsum.photos/seed/musica/600/400',
      description: 'Apresentação dos alunos da oficina de música com clássicos do choro brasileiro.'
    },
    {
      id: 3,
      title: 'Apresentação de Fandango Caiçara',
      category: 'Dança',
      date: 'Domingo, 22/03',
      time: '16:00',
      location: 'Teatro da Fábrica',
      age: 'Livre',
      image: 'https://picsum.photos/seed/danca/600/400',
      description: 'Celebração da cultura tradicional caiçara com grupos locais convidados.'
    },
    {
      id: 4,
      title: 'Oficina Aberta: Pintura em Tela',
      category: 'Artes Visuais',
      date: 'Quarta, 25/03',
      time: '14:00',
      location: 'Ateliê 1',
      age: 'A partir de 12 anos',
      image: 'https://picsum.photos/seed/pintura/600/400',
      description: 'Venha experimentar técnicas básicas de pintura em tela. Material incluso.'
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-10">
        <h1 className="text-4xl font-bold text-slate-900 tracking-tight mb-4">Programação Cultural</h1>
        <p className="text-lg text-slate-600 max-w-3xl">
          Confira o que está acontecendo na Fábrica de Cultura Iguape. Todos os eventos são gratuitos.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar / Filters */}
        <div className="w-full lg:w-1/4">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 sticky top-28">
            <div className="flex items-center gap-2 mb-6 pb-4 border-b border-slate-100">
              <Filter className="w-5 h-5 text-slate-500" />
              <h2 className="text-lg font-semibold text-slate-900">Filtros</h2>
            </div>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Data</label>
                <select className="w-full border-slate-300 rounded-lg shadow-sm focus:border-blue-500 focus:ring-blue-500 text-sm py-2 px-3 border bg-white">
                  <option>Qualquer data</option>
                  <option>Hoje</option>
                  <option>Esta semana</option>
                  <option>Este mês</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Categoria</label>
                <div className="space-y-2">
                  {['Teatro', 'Música', 'Dança', 'Artes Visuais', 'Literatura'].map((cat) => (
                    <label key={cat} className="flex items-center gap-2">
                      <input type="checkbox" className="rounded border-slate-300 text-blue-600 focus:ring-blue-500" />
                      <span className="text-sm text-slate-600">{cat}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Faixa Etária</label>
                <select className="w-full border-slate-300 rounded-lg shadow-sm focus:border-blue-500 focus:ring-blue-500 text-sm py-2 px-3 border bg-white">
                  <option>Todas</option>
                  <option>Livre</option>
                  <option>Infantil</option>
                  <option>Jovens</option>
                  <option>Adultos</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Event List */}
        <div className="w-full lg:w-3/4">
          <div className="mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="relative w-full sm:w-72">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-slate-400" />
              </div>
              <input
                type="text"
                className="block w-full pl-10 pr-3 py-2 border border-slate-300 rounded-lg leading-5 bg-white placeholder-slate-500 focus:outline-none focus:placeholder-slate-400 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                placeholder="Buscar eventos..."
              />
            </div>
            <div className="text-sm text-slate-500">
              Mostrando {events.length} eventos
            </div>
          </div>

          <div className="space-y-6">
            {events.map((event) => (
              <div key={event.id} className="flex flex-col sm:flex-row bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-md transition-shadow">
                <div className="sm:w-1/3 aspect-video sm:aspect-auto relative">
                  <img src={event.image} alt={event.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-full text-[10px] font-bold text-slate-900 uppercase tracking-wider">
                    {event.category}
                  </div>
                </div>
                <div className="p-6 sm:w-2/3 flex flex-col">
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-500 mb-3">
                    <span className="flex items-center gap-1 font-medium text-blue-700"><Calendar className="w-4 h-4" /> {event.date}</span>
                    <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {event.time}</span>
                    <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> {event.location}</span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">
                    {event.title}
                  </h3>
                  <p className="text-slate-600 mb-6 line-clamp-2">
                    {event.description}
                  </p>
                  <div className="mt-auto flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-800">
                        {event.age}
                      </span>
                      <span className="text-sm font-medium text-blue-600">Gratuito</span>
                    </div>
                    <Link to={`/programacao/${event.id}`} className="px-4 py-2 bg-slate-900 text-white text-sm font-medium rounded-lg hover:bg-slate-800 transition-colors">
                      Mais detalhes
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
