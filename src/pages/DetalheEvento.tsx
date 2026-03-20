import { ArrowLeft, Calendar, Clock, MapPin, Share2 } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';

export function DetalheEvento() {
  const { id } = useParams();
  
  // Mock data for the event
  const event = {
    id: id,
    title: 'Espetáculo: Contos de Iguape',
    category: 'Teatro',
    date: 'Hoje',
    time: '15:00',
    location: 'Teatro da Fábrica',
    age: 'Livre',
    image: 'https://picsum.photos/seed/teatro/1200/600',
    description: `Uma viagem pelas lendas e histórias da nossa região, contada através de teatro de bonecos. 
    
O espetáculo "Contos de Iguape" resgata a memória oral caiçara, trazendo para o palco personagens folclóricos e causos que permeiam o imaginário local há gerações. Com manipulação de bonecos artesanais e trilha sonora original executada ao vivo, a peça encanta crianças e adultos.

Após a apresentação, haverá um bate-papo com os criadores sobre o processo de pesquisa e confecção dos bonecos.`,
    orientations: 'Chegue com 30 minutos de antecedência. Sujeito à lotação do espaço (250 lugares).'
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link to="/programacao" className="inline-flex items-center gap-2 text-blue-600 font-medium hover:text-blue-700 transition-colors mb-8">
        <ArrowLeft className="w-4 h-4" /> Voltar para a programação
      </Link>

      <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
        <div className="aspect-video relative">
          <img src={event.image} alt={event.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-sm px-4 py-1.5 rounded-full text-xs font-bold text-slate-900 uppercase tracking-wider shadow-sm">
            {event.category}
          </div>
        </div>

        <div className="p-8 md:p-12">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-4 text-slate-600 mb-6 pb-6 border-b border-slate-100">
            <span className="flex items-center gap-2 font-medium text-blue-700"><Calendar className="w-5 h-5" /> {event.date}</span>
            <span className="flex items-center gap-2"><Clock className="w-5 h-5" /> {event.time}</span>
            <span className="flex items-center gap-2"><MapPin className="w-5 h-5" /> {event.location}</span>
          </div>

          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6 leading-tight">
            {event.title}
          </h1>

          <div className="flex flex-wrap items-center gap-4 mb-8">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-slate-100 text-slate-800">
              Classificação: {event.age}
            </span>
            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
              Entrada Gratuita
            </span>
          </div>

          <div className="prose prose-slate prose-lg max-w-none mb-10">
            {event.description.split('\n\n').map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6 mb-10">
            <h3 className="font-bold text-amber-900 mb-2">Orientações importantes</h3>
            <p className="text-amber-800">{event.orientations}</p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4 pt-8 border-t border-slate-100">
            <button className="w-full sm:w-auto px-8 py-4 bg-fabrica-gradient text-white font-bold rounded-xl hover:opacity-90 transition-opacity text-center">
              Adicionar ao Calendário
            </button>
            <button className="w-full sm:w-auto px-6 py-4 border border-slate-300 text-slate-700 font-medium rounded-xl hover:bg-slate-50 transition-colors flex justify-center items-center gap-2">
              <Share2 className="w-5 h-5" /> Compartilhar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
