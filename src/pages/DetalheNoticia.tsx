import { ArrowLeft, Calendar, Share2 } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';

export function DetalheNoticia() {
  const { id } = useParams();
  
  // Mock data for the news
  const news = {
    id: id,
    title: 'Fábrica de Cultura Iguape abre 200 vagas para cursos no 2º semestre',
    date: '15 de Março de 2026',
    category: 'Cursos',
    image: 'https://picsum.photos/seed/news1/1200/600',
    content: `As inscrições começam na próxima segunda-feira e podem ser feitas presencialmente ou pelo site. Há opções para crianças, jovens e adultos em diversas linguagens artísticas.

A Fábrica de Cultura Iguape anuncia a abertura de 200 novas vagas para cursos e oficinas regulares no segundo semestre de 2026. As atividades, que são totalmente gratuitas, abrangem áreas como teatro, dança, música, artes visuais, tecnologia e literatura.

"Nosso objetivo é ampliar cada vez mais o acesso da comunidade iguapense à formação cultural de qualidade", afirma a coordenação da unidade. "Temos turmas voltadas para diferentes faixas etárias, desde crianças a partir de 8 anos até adultos e idosos."

As inscrições poderão ser realizadas a partir do dia 20 de março, diretamente na recepção da Fábrica de Cultura (R. XV de Novembro, 522 - Centro Histórico) ou através do nosso portal online. Para a matrícula presencial, é necessário apresentar RG, CPF e comprovante de residência. Menores de idade devem estar acompanhados por um responsável legal.

Entre os destaques deste semestre estão as novas turmas de Iniciação Teatral, Violão Básico, Dança Contemporânea e Criação de Jogos (Scratch). As vagas são limitadas e preenchidas por ordem de chegada.

Não perca a oportunidade de desenvolver novas habilidades e participar ativamente da vida cultural da nossa cidade!`,
    author: 'Equipe de Comunicação'
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link to="/noticias" className="inline-flex items-center gap-2 text-blue-600 font-medium hover:text-blue-700 transition-colors mb-8">
        <ArrowLeft className="w-4 h-4" /> Voltar para notícias
      </Link>

      <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
        <div className="aspect-video relative">
          <img src={news.image} alt={news.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-sm px-4 py-1.5 rounded-full text-xs font-bold text-slate-900 uppercase tracking-wider shadow-sm">
            {news.category}
          </div>
        </div>

        <div className="p-8 md:p-12">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-6 border-b border-slate-100">
            <div className="flex items-center gap-2 text-slate-500 font-medium">
              <Calendar className="w-5 h-5" /> {news.date}
            </div>
            <div className="text-sm text-slate-500">
              Por <span className="font-medium text-slate-700">{news.author}</span>
            </div>
          </div>

          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-10 leading-tight">
            {news.title}
          </h1>

          <div className="prose prose-slate prose-lg max-w-none mb-12">
            {news.content.split('\n\n').map((paragraph, i) => (
              <p key={i} className={i === 0 ? "text-xl text-slate-700 leading-relaxed font-medium mb-8" : "mb-6"}>
                {paragraph}
              </p>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4 pt-8 border-t border-slate-100">
            <button className="w-full sm:w-auto px-6 py-4 border border-slate-300 text-slate-700 font-medium rounded-xl hover:bg-slate-50 transition-colors flex justify-center items-center gap-2">
              <Share2 className="w-5 h-5" /> Compartilhar matéria
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
