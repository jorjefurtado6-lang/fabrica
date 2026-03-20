import { MapPin, Clock, Phone, Bus, Car, Accessibility, ExternalLink } from 'lucide-react';

export function ComoChegar() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-10">
        <h1 className="text-4xl font-bold text-slate-900 tracking-tight mb-4">Como Chegar</h1>
        <p className="text-lg text-slate-600 max-w-3xl">
          A Fábrica de Cultura Iguape está localizada no centro histórico da cidade, de fácil acesso para todos.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
        {/* Info Cards */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-blue-100 text-blue-600 rounded-xl shrink-0">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">Endereço</h3>
                <p className="text-slate-600 leading-relaxed">
                  R. XV de Novembro, 522<br />
                  Centro Histórico de São Paulo<br />
                  Iguape - SP<br />
                  CEP: 11920-000
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-blue-100 text-blue-600 rounded-xl shrink-0">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">Horário de Funcionamento</h3>
                <ul className="text-slate-600 space-y-1">
                  <li><strong>Terça a Sexta:</strong> 09h às 19h</li>
                  <li><strong>Sábado:</strong> 09h às 17h</li>
                  <li><strong>Domingo:</strong> Conforme a programação</li>
                  <li><strong>Segunda:</strong> Sem atendimento</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-blue-100 text-blue-600 rounded-xl shrink-0">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">Contato Rápido</h3>
                <p className="text-slate-600">
                  (13) 3841-4004<br />
                  <span className="text-sm text-slate-500">Atendimento durante o horário de funcionamento.</span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Map Area */}
        <div className="lg:col-span-2 bg-slate-200 rounded-2xl overflow-hidden border border-slate-300 min-h-[400px] relative flex flex-col items-center justify-center p-8 text-center">
          <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=1000&auto=format&fit=crop')] bg-cover bg-center mix-blend-luminosity"></div>
          <div className="relative z-10 bg-white/90 backdrop-blur-sm p-8 rounded-2xl shadow-lg max-w-md w-full border border-white/20">
            <MapPin className="w-12 h-12 text-blue-600 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-slate-900 mb-2">Localização</h2>
            <p className="text-slate-600 mb-6">
              R. XV de Novembro, 522 - Centro Histórico<br />
              Iguape - SP, 11920-000
            </p>
            <a 
              href="https://maps.google.com/?q=Fábrica+de+Cultura+Iguape+-+R.+XV+de+Novembro,+522+-+Centro+Histórico,+Iguape+-+SP" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 w-full bg-blue-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-blue-700 transition-colors shadow-sm"
            >
              Abrir no Google Maps
              <ExternalLink className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>

      {/* Transport Options */}
      <h2 className="text-2xl font-bold text-slate-900 mb-8">Opções de Transporte</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200">
          <Bus className="w-8 h-8 text-blue-600 mb-4" />
          <h3 className="text-lg font-bold text-slate-900 mb-2">Ônibus</h3>
          <p className="text-slate-600 text-sm">
            O terminal rodoviário de Iguape fica a aproximadamente 15 minutos de caminhada da Fábrica. 
            Linhas municipais param na praça central, a 2 minutos do local.
          </p>
        </div>
        
        <div className="bg-white p-6 rounded-2xl border border-slate-200">
          <Car className="w-8 h-8 text-blue-600 mb-4" />
          <h3 className="text-lg font-bold text-slate-900 mb-2">Carro / Estacionamento</h3>
          <p className="text-slate-600 text-sm">
            Há vagas de estacionamento público nas ruas ao redor da Fábrica. 
            Não possuímos estacionamento privativo para visitantes.
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200">
          <Accessibility className="w-8 h-8 text-blue-600 mb-4" />
          <h3 className="text-lg font-bold text-slate-900 mb-2">Acessibilidade</h3>
          <p className="text-slate-600 text-sm">
            O prédio é totalmente acessível, contando com rampas, elevadores, piso tátil 
            e banheiros adaptados em todos os andares.
          </p>
        </div>
      </div>
    </div>
  );
}
