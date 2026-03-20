import { useState } from 'react';
import { Camera, Filter, Image as ImageIcon, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface GalleryItem {
  id: number;
  title: string;
  category: 'Eventos' | 'Ateliês e Trilhas';
  description: string;
  imageUrl: string;
  date: string;
}

const galleryData: GalleryItem[] = [
  {
    id: 1,
    title: 'Mostra de Artes Visuais',
    category: 'Eventos',
    description: 'Exposição dos trabalhos finais dos alunos do curso de pintura e escultura.',
    imageUrl: 'https://picsum.photos/seed/art-show/800/600',
    date: 'Dezembro 2025'
  },
  {
    id: 2,
    title: 'Oficina de Fotografia Digital',
    category: 'Ateliês e Trilhas',
    description: 'Alunos praticando técnicas de composição no centro histórico de Iguape.',
    imageUrl: 'https://picsum.photos/seed/photo-class/800/600',
    date: 'Novembro 2025'
  },
  {
    id: 3,
    title: 'Festival de Inverno',
    category: 'Eventos',
    description: 'Apresentação musical no palco principal da Fábrica durante o festival.',
    imageUrl: 'https://picsum.photos/seed/music-fest/800/600',
    date: 'Julho 2025'
  },
  {
    id: 4,
    title: 'Trabalhos em Cerâmica',
    category: 'Ateliês e Trilhas',
    description: 'Peças produzidas pelos alunos no atelier de cerâmica e modelagem.',
    imageUrl: 'https://picsum.photos/seed/pottery/800/600',
    date: 'Outubro 2025'
  },
  {
    id: 5,
    title: 'Apresentação de Teatro',
    category: 'Eventos',
    description: 'Espetáculo de encerramento do semestre do curso de iniciação teatral.',
    imageUrl: 'https://picsum.photos/seed/theater-play/800/600',
    date: 'Junho 2025'
  },
  {
    id: 6,
    title: 'Workshop de Pintura em Tela',
    category: 'Ateliês e Trilhas',
    description: 'Processo criativo durante o workshop intensivo de técnicas clássicas.',
    imageUrl: 'https://picsum.photos/seed/painting/800/600',
    date: 'Agosto 2025'
  },
  {
    id: 7,
    title: 'Encontro de Fandango',
    category: 'Eventos',
    description: 'Registro do encontro regional de grupos de Fandango Caiçara.',
    imageUrl: 'https://picsum.photos/seed/fandango/800/600',
    date: 'Setembro 2025'
  },
  {
    id: 8,
    title: 'Atelier de Gravura',
    category: 'Ateliês e Trilhas',
    description: 'Produção de xilogravuras inspiradas na arquitetura local.',
    imageUrl: 'https://picsum.photos/seed/engraving/800/600',
    date: 'Maio 2025'
  }
];

export function Galeria() {
  const [filter, setFilter] = useState<'Todos' | 'Eventos' | 'Ateliês e Trilhas'>('Todos');
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);

  const filteredItems = filter === 'Todos' 
    ? galleryData 
    : galleryData.filter(item => item.category === filter);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-slate-900 tracking-tight mb-4 flex items-center gap-3">
          <Camera className="w-8 h-8 text-blue-600" />
          Galeria de Fotos
        </h1>
        <p className="text-lg text-slate-600 max-w-3xl">
          Explore os registros de nossos eventos, mostras de arte e o dia a dia dos trabalhos realizados em nossos ateliers.
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-4 mb-10">
        <div className="flex items-center gap-2 text-slate-500 mr-2">
          <Filter className="w-4 h-4" />
          <span className="text-sm font-medium uppercase tracking-wider">Filtrar por:</span>
        </div>
        <div className="flex gap-2">
          {(['Todos', 'Eventos', 'Ateliês e Trilhas'] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                filter === cat
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-200'
                  : 'bg-white text-slate-600 border border-slate-200 hover:border-blue-300 hover:text-blue-600'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Gallery Grid */}
      <motion.div 
        layout
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
      >
        <AnimatePresence mode="popLayout">
          {filteredItems.map((item) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="group relative bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer"
              onClick={() => setSelectedImage(item)}
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-blue-500 text-white uppercase tracking-widest mb-2 w-fit">
                  {item.category}
                </span>
                <h3 className="text-white font-bold text-lg leading-tight">{item.title}</h3>
                <p className="text-slate-200 text-xs mt-1">{item.date}</p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8 bg-slate-950/95 backdrop-blur-sm"
            onClick={() => setSelectedImage(null)}
          >
            <button 
              className="absolute top-6 right-6 p-2 text-white/50 hover:text-white transition-colors"
              onClick={() => setSelectedImage(null)}
            >
              <X className="w-8 h-8" />
            </button>
            
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="max-w-5xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="grid grid-cols-1 lg:grid-cols-3">
                <div className="lg:col-span-2 bg-slate-100 flex items-center justify-center">
                  <img
                    src={selectedImage.imageUrl}
                    alt={selectedImage.title}
                    className="w-full h-auto max-h-[70vh] object-contain"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-8 lg:p-10 flex flex-col justify-center">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-blue-100 text-blue-700 uppercase tracking-widest mb-4 w-fit">
                    {selectedImage.category}
                  </span>
                  <h2 className="text-3xl font-bold text-slate-900 mb-4">{selectedImage.title}</h2>
                  <p className="text-slate-600 mb-6 leading-relaxed">
                    {selectedImage.description}
                  </p>
                  <div className="flex items-center gap-2 text-sm text-slate-400">
                    <ImageIcon className="w-4 h-4" />
                    <span>Registrado em {selectedImage.date}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Empty State */}
      {filteredItems.length === 0 && (
        <div className="py-20 text-center">
          <ImageIcon className="w-16 h-16 text-slate-200 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-slate-900">Nenhuma imagem encontrada</h3>
          <p className="text-slate-500">Tente mudar o filtro para ver outras fotos.</p>
        </div>
      )}
    </div>
  );
}
