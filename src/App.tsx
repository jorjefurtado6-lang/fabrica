/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { Programacao } from './pages/Programacao';
import { DetalheEvento } from './pages/DetalheEvento';
import { Cursos } from './pages/Cursos';
import { DetalheCurso } from './pages/DetalheCurso';
import { Noticias } from './pages/Noticias';
import { DetalheNoticia } from './pages/DetalheNoticia';
import { Sobre } from './pages/Sobre';
import { ComoChegar } from './pages/ComoChegar';
import { Contato } from './pages/Contato';
import { Galeria } from './pages/Galeria';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="programacao" element={<Programacao />} />
          <Route path="programacao/:id" element={<DetalheEvento />} />
          <Route path="cursos" element={<Cursos />} />
          <Route path="cursos/:id" element={<DetalheCurso />} />
          <Route path="noticias" element={<Noticias />} />
          <Route path="noticias/:id" element={<DetalheNoticia />} />
          <Route path="galeria" element={<Galeria />} />
          <Route path="sobre" element={<Sobre />} />
          <Route path="como-chegar" element={<ComoChegar />} />
          <Route path="contato" element={<Contato />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
