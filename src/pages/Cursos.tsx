import { Clock, Filter, Search, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Cursos() {
  const courses = [
    {
      id: 1,
      title: 'Iniciação Teatral',
      category: 'Teatro',
      age: 'Jovens de 12 a 17 anos',
      schedule: 'Terças e Quintas, 14h às 17h',
      duration: '6 meses',
      status: 'Inscrições Abertas',
      image: 'https://picsum.photos/seed/teatro/600/400'
    },
    {
      id: 2,
      title: 'Violão Básico',
      category: 'Música',
      age: 'A partir de 18 anos',
      schedule: 'Sábados, 09h às 12h',
      duration: '4 meses',
      status: 'Inscrições Abertas',
      image: 'https://picsum.photos/seed/violao/600/400'
    },
    {
      id: 3,
      title: 'Dança Contemporânea',
      category: 'Dança',
      age: 'Jovens e Adultos',
      schedule: 'Quartas e Sextas, 19h às 21h',
      duration: '6 meses',
      status: 'Vagas Esgotadas',
      image: 'https://picsum.photos/seed/danca/600/400'
    },
    {
      id: 4,
      title: 'Fotografia com Celular',
      category: 'Artes Visuais',
      age: 'A partir de 14 anos',
      schedule: 'Segundas, 15h às 18h',
      duration: '2 meses',
      status: 'Inscrições em Breve',
      image: 'https://picsum.photos/seed/foto/600/400'
    },
    {
      id: 5,
      title: 'Criação de Jogos (Scratch)',
      category: 'Tecnologia',
      age: 'Crianças de 8 a 11 anos',
      schedule: 'Terças, 09h às 11h',
      duration: '3 meses',
      status: 'Inscrições Abertas',
      image: 'https://picsum.photos/seed/tech/600/400'
    },
    {
      id: 6,
      title: 'Escrita Criativa',
      category: 'Literatura',
      age: 'A partir de 16 anos',
      schedule: 'Quintas, 19h às 21h',
      duration: '4 meses',
      status: 'Inscrições Abertas',
      image: 'https://picsum.photos/seed/livro/600/400'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-10">
        <h1 className="text-4xl font-bold text-slate-900 tracking-tight mb-4">Ateliês e Trilhas</h1>
        <p className="text-lg text-slate-600 max-w-3xl">
          Descubra novas habilidades, expresse sua criatividade e conecte-se com a arte. Todas as atividades são gratuitas.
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
                <label className="block text-sm font-medium text-slate-700 mb-2">Status</label>
                <select className="w-full border-slate-300 rounded-lg shadow-sm focus:border-blue-500 focus:ring-blue-500 text-sm py-2 px-3 border bg-white">
                  <option>Todos</option>
                  <option>Inscrições Abertas</option>
                  <option>Em Breve</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Faixa Etária</label>
                <select className="w-full border-slate-300 rounded-lg shadow-sm focus:border-blue-500 focus:ring-blue-500 text-sm py-2 px-3 border bg-white">
                  <option>Todas</option>
                  <option>Crianças (até 11 anos)</option>
                  <option>Jovens (12 a 17 anos)</option>
                  <option>Adultos (+18 anos)</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Turno</label>
                <div className="space-y-2">
                  {['Manhã', 'Tarde', 'Noite', 'Finais de Semana'].map((turno) => (
                    <label key={turno} className="flex items-center gap-2">
                      <input type="checkbox" className="rounded border-slate-300 text-blue-600 focus:ring-blue-500" />
                      <span className="text-sm text-slate-600">{turno}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Modalidade</label>
                <div className="space-y-2">
                  {['Teatro', 'Música', 'Dança', 'Artes Visuais', 'Tecnologia', 'Literatura'].map((mod) => (
                    <label key={mod} className="flex items-center gap-2">
                      <input type="checkbox" className="rounded border-slate-300 text-blue-600 focus:ring-blue-500" />
                      <span className="text-sm text-slate-600">{mod}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Course Grid */}
        <div className="w-full lg:w-3/4">
          <div className="mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="relative w-full sm:w-72">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-slate-400" />
              </div>
              <input
                type="text"
                className="block w-full pl-10 pr-3 py-2 border border-slate-300 rounded-lg leading-5 bg-white placeholder-slate-500 focus:outline-none focus:placeholder-slate-400 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                placeholder="Buscar Ateliês e Trilhas..."
              />
            </div>
            <div className="text-sm text-slate-500">
              Mostrando {courses.length} Ateliês e Trilhas
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {courses.map((course) => (
              <div key={course.id} className="flex flex-col bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-md transition-shadow relative">
                {course.status === 'Inscrições Abertas' && (
                  <div className="absolute top-0 right-0 w-2 h-full bg-fabrica-gradient z-10" />
                )}
                <div className="aspect-video relative overflow-hidden bg-slate-100">
                  <img src={course.image} alt={course.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-full text-[10px] font-bold text-slate-900 uppercase tracking-wider">
                    {course.category}
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <div className="mb-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      course.status === 'Inscrições Abertas' ? 'bg-blue-100 text-blue-800' :
                      course.status === 'Vagas Esgotadas' ? 'bg-slate-100 text-slate-600' :
                      'bg-amber-100 text-amber-800'
                    }`}>
                      {course.status}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-4">
                    {course.title}
                  </h3>
                  <div className="space-y-3 mb-6 flex-grow">
                    <div className="flex items-start gap-3 text-sm text-slate-600">
                      <Users className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
                      <span>{course.age}</span>
                    </div>
                    <div className="flex items-start gap-3 text-sm text-slate-600">
                      <Clock className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
                      <span>{course.schedule}</span>
                    </div>
                    <div className="flex items-start gap-3 text-sm text-slate-600">
                      <span className="w-4 h-4 text-slate-400 mt-0.5 shrink-0 flex items-center justify-center text-xs font-bold border border-slate-400 rounded-full">D</span>
                      <span>Duração: {course.duration}</span>
                    </div>
                  </div>
                  <div className="mt-auto pt-4 border-t border-slate-100">
                    <Link to={`/cursos/${course.id}`} className={`block w-full text-center px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      course.status === 'Inscrições Abertas' 
                        ? 'bg-blue-600 text-white hover:bg-blue-700' 
                        : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                    }`}>
                      {course.status === 'Inscrições Abertas' ? 'Fazer Inscrição' : 'Mais Detalhes'}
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
