import React, { useState, useEffect } from 'react';
import { Card } from 'primereact/card';
import { Button } from 'primereact/button';
import { Sidebar } from 'primereact/sidebar';

function App() {
  const [shortcutsVisible, setShortcutsVisible] = useState(true);

  const links = [
    { name: 'Cartão de visitas', url: 'imagemPraAdesivo.html', key: '1' },
    { name: 'Imagem personalizadas(multiplas imagens)', url: 'imagemPraAdesivo2.html', key: '2' },
    { name: 'Imagem personalizadas(meia folha)', url: 'imagemPersonalizadaMeiafolha.html', key: '' },
    { name: 'Foto 3x4', url: 'fotos3por4.html', key: '3' },
    { name: 'Foto para moldura 10x15 (1 imagem somente)', url: 'fotodemoldurameiafolhaou1imagem.html', key: '' },
    { name: 'Foto para moldura 10x15 (menos que 4)', url: 'fotopramolduramenrquequatro.html', key: '' },
    { name: 'Foto para moldura 15x20 (menos que 2)', url: 'fotoquinzeporvinte.html', key: '' },
    { name: 'Foto para moldura (tecla M)', url: 'fotoParaMoldura.html', key: 'm' },
    { name: 'Imagem para trabalho escolar', url: 'imagemParaTrabalhoEscolar.html', key: '4' },
    { name: 'Plaquinha de pix(1 placa)', url: 'plaquinhapixumaplaca.html', key: '' },
    { name: 'Plaquinha de pix', url: 'plaquinhaDePix.html', key: '5' },
    { name: 'Plaquinha de pix(meia folha)', url: 'plaquinhaDePixMeiaFolha.html', key: '' },
    { name: 'Ler qr code', url: 'lerqrcode2.html', key: '' },
    { name: 'Scanner OCR', url: 'scanerglmax3.html', key: '' },
    { name: 'Contrato de aluguel', url: 'contratoDeAluguel.html', key: '6' },
    { name: 'Licenciamento Detran', url: 'https://sistemas.detran.ce.gov.br/central', key: '7' },
    { name: 'IPVA Sefaz', url: 'https://ipva.sefaz.ce.gov.br/#/emitir-dae', key: '8' },
    { name: '2ª Via enel', url: 'https://www.eneldistribuicao.com.br/ce/AcessoRapidoSegundaVia.aspx', key: '9' },
    { name: 'Sap Senhas', url: 'https://visita.sap.ce.gov.br/visita/', key: 's' },
    { name: 'PGMEI (tecla P)', url: 'https://www8.receita.fazenda.gov.br/SimplesNacional/Aplicacoes/ATSPO/pgmei.app/Identificacao', key: 'p' },
    { name: 'Agendamento Cagece', url: 'https://www.cagece.com.br/canais-de-atendimento/lojas-de-atendimento/agendamento-de-atendimento/', key: '-' },
    { name: 'IPTU', url: 'https://grpfordam.sefin.fortaleza.ce.gov.br/grpfor/pagesPublic/iptu/damIptu/imprimirDamIptu.seam', key: '+' },
  ];

  const openLink = (url) => {
    window.open(url, '_blank');
  };

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.target.tagName === 'INPUT' || event.target.tagName === 'TEXTAREA') return;

      if (event.code === 'Space') {
        event.preventDefault();
        setShortcutsVisible(!shortcutsVisible);
      }

      const link = links.find(l => l.key === event.key.toLowerCase());
      if (link) {
        openLink(link.url);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [shortcutsVisible]);

  return (
    <div>
      <img src="/logo expert net.svg" width="900px" height="120px" alt="Logo" />
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center' }}>
        {links.map((link, index) => (
          <Card key={index} title={link.name} style={{ width: '300px', margin: '10px' }}>
            <Button label="Abrir" onClick={() => openLink(link.url)} />
          </Card>
        ))}
      </div>
      <Sidebar visible={shortcutsVisible} onHide={() => setShortcutsVisible(false)} position="bottom-right" style={{ width: '300px' }}>
        <h3>ATALHOS:</h3>
        <ul>
          {links.filter(l => l.key).map((link, index) => (
            <li key={index}>{link.key} → {link.name}</li>
          ))}
          <li>ESPAÇO → mostrar/ocultar</li>
        </ul>
      </Sidebar>
    </div>
  );
}

export default App;