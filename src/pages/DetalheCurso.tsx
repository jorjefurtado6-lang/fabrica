import { ArrowLeft, Calendar, Clock, Users, CheckCircle2, Share2 } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';

export function DetalheCurso() {
  const { id } = useParams();
  
  // Mock data for the course
  const course = {
    id: id,
    title: 'Iniciação Teatral',
    category: 'Teatro',
    age: 'Jovens de 12 a 17 anos',
    schedule: 'Terças e Quintas, 14h às 17h',
    duration: '6 meses',
    status: 'Inscrições Abertas',
    image: 'https://picsum.photos/seed/teatro/1200/600',
    description: `Descubra o mundo do teatro através de jogos, improvisação e expressão corporal.
    
A oficina de Iniciação Teatral busca introduzir os jovens ao universo das artes cênicas de forma lúdica e participativa. Durante os encontros, os aprendizes terão contato com técnicas de expressão vocal e corporal, jogos teatrais, construção de personagens e noções básicas de dramaturgia.

O objetivo principal não é a formação de atores profissionais, mas sim o desenvolvimento da criatividade, da desinibição, do trabalho em equipe e da empatia. Ao final do semestre, a turma apresentará um exercício cênico aberto ao público.`,
    requirements: 'Não é necessária experiência prévia. Venha com roupas confortáveis que permitam movimentação.',
    vacancies: 20
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link to="/cursos" className="inline-flex items-center gap-2 text-blue-600 font-medium hover:text-blue-700 transition-colors mb-8">
        <ArrowLeft className="w-4 h-4" /> Voltar para Ateliês e Trilhas
      </Link>

      <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
        <div className="aspect-video relative">
          <img src={course.image} alt={course.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-sm px-4 py-1.5 rounded-full text-xs font-bold text-slate-900 uppercase tracking-wider shadow-sm">
            {course.category}
          </div>
          {course.status === 'Inscrições Abertas' && (
            <div className="absolute top-6 right-6 bg-fabrica-gradient text-white px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider shadow-sm">
              Inscrições Abertas
            </div>
          )}
        </div>

        <div className="p-8 md:p-12">
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-8 leading-tight">
            {course.title}
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10 p-6 bg-slate-50 rounded-2xl border border-slate-100">
            <div className="flex items-start gap-3">
              <Users className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
              <div>
                <span className="block text-sm font-medium text-slate-500">Público-alvo</span>
                <span className="text-slate-900 font-medium">{course.age}</span>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
              <div>
                <span className="block text-sm font-medium text-slate-500">Dias e Horários</span>
                <span className="text-slate-900 font-medium">{course.schedule}</span>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Calendar className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
              <div>
                <span className="block text-sm font-medium text-slate-500">Duração</span>
                <span className="text-slate-900 font-medium">{course.duration}</span>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
              <div>
                <span className="block text-sm font-medium text-slate-500">Vagas</span>
                <span className="text-slate-900 font-medium">{course.vacancies} vagas disponíveis</span>
              </div>
            </div>
          </div>

          <div className="prose prose-slate prose-lg max-w-none mb-10">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Sobre Ateliês e Trilhas</h2>
            {course.description.split('\n\n').map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6 mb-10">
            <h3 className="font-bold text-amber-900 mb-2">Pré-requisitos</h3>
            <p className="text-amber-800">{course.requirements}</p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4 pt-8 border-t border-slate-100">
            {course.status === 'Inscrições Abertas' ? (
              <button className="w-full sm:w-auto px-8 py-4 bg-fabrica-gradient text-white font-bold rounded-xl hover:opacity-90 transition-opacity text-center">
                Fazer Inscrição
              </button>
            ) : (
              <button className="w-full sm:w-auto px-8 py-4 bg-slate-300 text-slate-600 font-bold rounded-xl cursor-not-allowed text-center">
                Inscrições Encerradas
              </button>
            )}
            <button className="w-full sm:w-auto px-6 py-4 border border-slate-300 text-slate-700 font-medium rounded-xl hover:bg-slate-50 transition-colors flex justify-center items-center gap-2">
              <Share2 className="w-5 h-5" /> Compartilhar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
