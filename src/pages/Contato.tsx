import { Mail, MessageSquare, Phone } from 'lucide-react';

export function Contato() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-10 text-center max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold text-slate-900 tracking-tight mb-4">Fale Conosco</h1>
        <p className="text-lg text-slate-600">
          Dúvidas, sugestões ou informações? Entre em contato com a equipe da Fábrica de Cultura Iguape.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20">
        {/* Contact Form */}
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Envie uma mensagem</h2>
          <form className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label htmlFor="nome" className="block text-sm font-medium text-slate-700 mb-2">Nome completo</label>
                <input 
                  type="text" 
                  id="nome" 
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-slate-50"
                  placeholder="Seu nome"
                  required
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2">E-mail</label>
                <input 
                  type="email" 
                  id="email" 
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-slate-50"
                  placeholder="seu@email.com"
                  required
                />
              </div>
            </div>

            <div>
              <label htmlFor="assunto" className="block text-sm font-medium text-slate-700 mb-2">Assunto</label>
              <select 
                id="assunto" 
                className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-slate-50"
              >
                <option>Dúvida sobre cursos</option>
                <option>Informações sobre programação</option>
                <option>Sugestões ou Reclamações</option>
                <option>Parcerias</option>
                <option>Outros</option>
              </select>
            </div>

            <div>
              <label htmlFor="mensagem" className="block text-sm font-medium text-slate-700 mb-2">Mensagem</label>
              <textarea 
                id="mensagem" 
                rows={5}
                className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-slate-50 resize-none"
                placeholder="Como podemos ajudar?"
                required
              ></textarea>
            </div>

            <button 
              type="submit" 
              className="w-full px-6 py-4 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition-colors flex justify-center items-center gap-2"
            >
              Enviar Mensagem
            </button>
          </form>
        </div>

        {/* Contact Info & FAQ */}
        <div className="space-y-12">
          {/* Direct Channels */}
          <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Canais Diretos</h2>
            <div className="space-y-6">
              <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100">
                <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">Telefone</h3>
                  <p className="text-slate-600">(13) 3841-4004</p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100">
                <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center shrink-0">
                  <MessageSquare className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">WhatsApp</h3>
                  <p className="text-slate-600">(13) 99999-0000</p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100">
                <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center shrink-0">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">E-mail</h3>
                  <p className="text-slate-600">contato@fabricadecultura.org.br</p>
                </div>
              </div>
            </div>
          </div>

          {/* FAQ */}
          <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Dúvidas Frequentes</h2>
            <div className="space-y-4">
              {[
                { q: 'Os cursos são realmente gratuitos?', a: 'Sim! Todas as atividades, cursos, oficinas e eventos da Fábrica de Cultura são 100% gratuitos.' },
                { q: 'Como faço para me inscrever?', a: 'As inscrições podem ser feitas presencialmente na recepção da unidade ou através dos links disponibilizados na página de Cursos quando as turmas estão abertas.' },
                { q: 'Preciso levar material para as oficinas?', a: 'Não. Todo o material necessário para a realização das atividades é fornecido gratuitamente pela Fábrica de Cultura.' }
              ].map((faq, i) => (
                <div key={i} className="p-5 rounded-2xl border border-slate-200 bg-white">
                  <h3 className="font-bold text-slate-900 mb-2">{faq.q}</h3>
                  <p className="text-slate-600 text-sm">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
