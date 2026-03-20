const fs = require('fs');
const cheerio = require('cheerio');

const html = fs.readFileSync('./events.html', 'utf8');
const $ = cheerio.load(html);

const events = [];

$('h3.titulo').each((i, el) => {
  const container = $(el).closest('.conteudo-programa-card').parent();
  const title = $(el).text().trim();
  const dateStr = container.find('.data-hora-local').text().replace(/\s+/g, ' ').trim();
  const category = container.find('.programacao-categoria').text().trim();
  const img = container.find('.imagem-programacao-card img').attr('src');
  const excerpt = container.find('.informacao-adicional').text().trim();
  
  if (title && img) {
    events.push({
      title,
      dateStr,
      category,
      img,
      excerpt
    });
  }
});

console.log(JSON.stringify(events.slice(0, 3), null, 2));
