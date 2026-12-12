<!doctype html>
<html lang="pt-BR">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="theme-color" content="#090b0e" />
    <meta
      name="description"
      content="Portfólio de Bruno Henrique, estudante de Tecnologia da Informação em Sete Lagoas, MG: programação, redes, hardware e web."
    />
    <title>Bruno Henrique | Portfólio</title>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;800&display=swap"
      rel="stylesheet"
    />
    <script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
    <style>
      :root {
        --bg: #090b0e;
        --s1: #11151a;
        --s2: #171d24;
        --text: #f4f6f8;
        --muted: #a2acb8;
        --g: #35d879;
        --gd: #1b9d58;
        --bd: #29313a;
        --r: 14px;
      }
      body.light {
        --bg: #f1f4f7;
        --s1: #fff;
        --s2: #eef1f4;
        --text: #17212b;
        --muted: #5c6875;
        --g: #0f8a4b;
        --gd: #08733d;
        --bd: #dce2e8;
      }
      * {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
      }
      html {
        scroll-behavior: smooth;
        scroll-padding-top: 84px;
      }
      body {
        background: var(--bg);
        color: var(--text);
        font:
          15px/1.7 "Plus Jakarta Sans",
          "Segoe UI",
          Arial,
          sans-serif;
        transition:
          background 0.3s,
          color 0.3s;
      }
      button,
      input,
      textarea,
      select {
        font: inherit;
      }
      a {
        color: inherit;
      }
      :focus-visible {
        outline: 3px solid var(--g);
        outline-offset: 3px;
      }
      .wrap {
        width: min(1120px, calc(100% - 40px));
        margin: auto;
      }
      .sec {
        padding: 80px 0;
      }
      h2 {
        font-size: clamp(26px, 4vw, 36px);
        line-height: 1.2;
        margin-bottom: 10px;
        letter-spacing: -0.5px;
      }
      .sub {
        color: var(--muted);
        margin-bottom: 32px;
        max-width: 60ch;
      }
      .g {
        color: var(--g);
      }
      .card {
        background: var(--s1);
        border: 1px solid var(--bd);
        border-radius: var(--r);
        transition:
          border-color 0.25s,
          box-shadow 0.25s;
      }
      .card:hover {
        border-color: var(--gd);
      }
      .reveal {
        opacity: 0;
        transform: translateY(18px);
        transition:
          opacity 0.6s,
          transform 0.6s;
      }
      .reveal.on {
        opacity: 1;
        transform: none;
      }
      @media (prefers-reduced-motion: reduce) {
        * {
          animation: none !important;
          transition-duration: 0.01ms !important;
          scroll-behavior: auto !important;
        }
        .reveal {
          opacity: 1;
          transform: none;
        }
      }
      #bar {
        position: fixed;
        top: 0;
        left: 0;
        height: 3px;
        width: 0;
        background: var(--g);
        z-index: 999;
      }
      header {
        position: sticky;
        top: 0;
        z-index: 100;
        background: var(--bg);
        border-bottom: 1px solid var(--bd);
      }
      .nav {
        min-height: 70px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 16px;
      }
      .logo {
        text-decoration: none;
        font-size: 20px;
        font-weight: 800;
        letter-spacing: -1px;
      }
      .links {
        display: flex;
        gap: 20px;
        list-style: none;
      }
      .links a {
        text-decoration: none;
        color: var(--muted);
        font-size: 13px;
        padding: 4px 0;
        border-bottom: 2px solid transparent;
        transition: 0.2s;
      }
      .links a:hover,
      .links a.act {
        color: var(--g);
        border-color: var(--g);
      }
      .acts {
        display: flex;
        gap: 8px;
      }
      .ib {
        width: 40px;
        height: 40px;
        border-radius: 10px;
        border: 1px solid var(--bd);
        background: var(--s1);
        color: var(--text);
        cursor: pointer;
      }
      .ib:hover {
        border-color: var(--g);
      }
      .burger {
        display: none;
      }
      .btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        padding: 12px 20px;
        border-radius: 10px;
        border: 1px solid transparent;
        text-decoration: none;
        cursor: pointer;
        font-weight: 700;
        font-size: 13px;
        transition: 0.2s;
      }
      .bp {
        background: var(--g);
        color: #07130c;
      }
      .bp:hover {
        transform: translateY(-2px);
        filter: brightness(1.1);
      }
      .bo {
        background: transparent;
        border-color: var(--bd);
        color: var(--text);
      }
      .bo:hover {
        border-color: var(--g);
        color: var(--g);
      }
      .hero {
        padding: 80px 0 70px;
        position: relative;
        overflow: hidden;
      }
      .hero:before {
        content: "";
        position: absolute;
        width: 460px;
        height: 460px;
        right: -140px;
        top: 0;
        background: radial-gradient(circle, rgba(53, 216, 121, 0.13), transparent 70%);
        pointer-events: none;
      }
      .hg {
        display: grid;
        grid-template-columns: 1.3fr 0.7fr;
        gap: 60px;
        align-items: center;
        position: relative;
      }
      .hero h1 {
        font-size: clamp(36px, 6vw, 62px);
        line-height: 1.08;
        letter-spacing: -2.5px;
        margin-bottom: 16px;
      }
      .type {
        color: var(--g);
        font-size: 18px;
        font-weight: 700;
        min-height: 32px;
        margin-bottom: 12px;
      }
      .type:after {
        content: "|";
        animation: bl 0.8s infinite;
      }
      @keyframes bl {
        50% {
          opacity: 0;
        }
      }
      .hd {
        max-width: 560px;
        color: var(--muted);
        font-size: 16px;
        margin-bottom: 26px;
      }
      .row {
        display: flex;
        gap: 12px;
        flex-wrap: wrap;
      }
      .facts {
        display: flex;
        flex-wrap: wrap;
        gap: 8px 22px;
        margin-top: 28px;
        color: var(--muted);
        font-size: 12px;
      }
      .ph {
        position: relative;
        max-width: 330px;
        margin: auto;
        width: 100%;
      }
      .ph img,
      .ph .ini {
        width: 100%;
        aspect-ratio: 4/5;
        object-fit: cover;
        object-position: center 25%;
        border-radius: 22px;
        border: 1px solid var(--bd);
        background: var(--s2);
        display: block;
      }
      .ph .ini {
        display: none;
        place-items: center;
        font-size: 84px;
        font-weight: 800;
        color: var(--g);
      }
      .ph:after {
        content: "";
        position: absolute;
        width: 72px;
        height: 72px;
        right: -12px;
        bottom: -12px;
        border-right: 3px solid var(--g);
        border-bottom: 3px solid var(--g);
        border-radius: 0 0 15px 0;
      }
      .stats {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
        gap: 14px;
        margin-top: -20px;
        position: relative;
      }
      .stat {
        padding: 18px;
        text-align: center;
      }
      .stat b {
        display: block;
        font-size: 28px;
        color: var(--g);
      }
      .stat span {
        font-size: 12px;
        color: var(--muted);
      }
      .two {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 22px;
      }
      .box {
        padding: 26px;
      }
      .box h3 {
        margin-bottom: 10px;
        font-size: 17px;
      }
      .box p {
        color: var(--muted);
        font-size: 14px;
      }
      .sk {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 16px;
      }
      .skc {
        padding: 22px;
      }
      .skc h3 {
        font-size: 15px;
        margin-bottom: 14px;
      }
      .tags {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        list-style: none;
      }
      .tag {
        background: var(--s2);
        border: 1px solid var(--bd);
        border-radius: 7px;
        padding: 6px 10px;
        font-size: 12px;
        transition: 0.2s;
      }
      .tag:hover {
        border-color: var(--g);
        color: var(--g);
      }
      .pj {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 20px;
      }
      .pc {
        overflow: hidden;
        display: flex;
        flex-direction: column;
      }
      .pc img,
      .pc .pl {
        width: 100%;
        height: 210px;
        object-fit: cover;
        object-position: top;
        display: block;
        background: var(--s2);
      }
      .pc .pl {
        display: grid;
        place-items: center;
        color: var(--g);
        font-size: 40px;
      }
      .pb {
        padding: 22px;
        display: flex;
        flex-direction: column;
        flex: 1;
      }
      .pb h3 {
        font-size: 18px;
        margin-bottom: 8px;
      }
      .pb p {
        color: var(--muted);
        font-size: 13px;
        margin-bottom: 14px;
      }
      .pt {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        margin-bottom: 16px;
      }
      .pt span {
        font-size: 11px;
        padding: 4px 9px;
        background: var(--s2);
        border-radius: 5px;
        color: var(--g);
      }
      .pl2 {
        margin-top: auto;
        color: var(--g);
        font-size: 13px;
        font-weight: 700;
        text-decoration: none;
      }
      .fil {
        display: flex;
        gap: 8px;
        flex-wrap: wrap;
        margin-bottom: 22px;
      }
      .fil button {
        padding: 8px 16px;
        border-radius: 99px;
        border: 1px solid var(--bd);
        background: transparent;
        color: var(--muted);
        cursor: pointer;
        font-size: 13px;
        font-weight: 600;
        transition: 0.2s;
      }
      .fil button:hover {
        border-color: var(--g);
        color: var(--g);
      }
      .fil button.on {
        background: var(--g);
        border-color: var(--g);
        color: #07130c;
      }
      .gal {
        columns: 3 280px;
        column-gap: 16px;
      }
      .gi {
        break-inside: avoid;
        margin-bottom: 16px;
        overflow: hidden;
        cursor: pointer;
        display: block;
        width: 100%;
        padding: 0;
        text-align: left;
        color: inherit;
      }
      .gi img {
        width: 100%;
        display: block;
        transition: transform 0.4s;
      }
      .gi:hover img {
        transform: scale(1.04);
      }
      .gi figcaption {
        padding: 12px 14px;
      }
      .gi strong {
        display: block;
        font-size: 14px;
      }
      .gi small {
        color: var(--muted);
        font-size: 12px;
      }
      .tl {
        border-left: 2px solid var(--gd);
        margin-left: 8px;
        padding-left: 25px;
      }
      .ti {
        position: relative;
        padding-bottom: 26px;
      }
      .ti:before {
        content: "";
        position: absolute;
        left: -33px;
        top: 7px;
        width: 12px;
        height: 12px;
        border-radius: 50%;
        background: var(--g);
        box-shadow: 0 0 0 5px var(--bg);
      }
      .ti h3 {
        font-size: 16px;
      }
      .ti p {
        color: var(--muted);
        font-size: 13px;
      }
      .ce {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 16px;
      }
      .cert {
        padding: 22px;
        display: flex;
        gap: 14px;
      }
      .cert i {
        width: 44px;
        height: 44px;
        flex-shrink: 0;
        border-radius: 11px;
        display: grid;
        place-items: center;
        background: var(--s2);
        color: var(--g);
        font-style: normal;
      }
      .cert h3 {
        font-size: 15px;
      }
      .cert p {
        font-size: 12px;
        color: var(--muted);
      }
      .cert a {
        color: var(--g);
        font-size: 12px;
        text-decoration: none;
      }
      .ct {
        padding: 44px;
        text-align: center;
      }
      .ct h2 {
        font-size: 30px;
      }
      .ct p {
        color: var(--muted);
        margin: 0 auto 24px;
        max-width: 52ch;
      }
      .ct .row {
        justify-content: center;
      }
      footer {
        border-top: 1px solid var(--bd);
        padding: 24px 0;
        color: var(--muted);
        font-size: 12px;
      }
      .fi {
        display: flex;
        justify-content: space-between;
        flex-wrap: wrap;
        gap: 10px;
      }
      .modal {
        position: fixed;
        inset: 0;
        background: rgba(0, 0, 0, 0.82);
        z-index: 300;
        display: none;
        align-items: center;
        justify-content: center;
        padding: 15px;
        overflow-y: auto;
      }
      .modal.open {
        display: flex;
      }
      .mb {
        width: min(720px, 100%);
        max-height: 92vh;
        overflow-y: auto;
        background: var(--s1);
        border: 1px solid var(--bd);
        border-radius: 16px;
        padding: 26px;
      }
      .mh {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 20px;
      }
      .mh h2 {
        font-size: 21px;
        margin: 0;
      }
      .fg {
        margin-bottom: 16px;
      }
      .fg label {
        display: block;
        font-weight: 700;
        font-size: 13px;
        margin-bottom: 6px;
      }
      .fg input,
      .fg textarea {
        width: 100%;
        background: var(--bg);
        color: var(--text);
        border: 1px solid var(--bd);
        border-radius: 8px;
        padding: 11px;
      }
      .fg textarea {
        min-height: 110px;
        resize: vertical;
      }
      .fg small {
        color: var(--muted);
        font-size: 11px;
      }
      #panel,
      #login.off {
        display: none;
      }
      #panel.on {
        display: block;
      }
      .st {
        font-size: 12px;
        color: var(--muted);
        margin: 10px 0;
      }
      #lb {
        background: rgba(0, 0, 0, 0.92);
      }
      #lb figure {
        max-width: min(1100px, 100%);
        text-align: center;
      }
      #lb img {
        max-width: 100%;
        max-height: 78vh;
        border-radius: 10px;
      }
      #lb figcaption {
        color: #fff;
        margin-top: 12px;
      }
      #lb .ib {
        position: fixed;
        top: 16px;
        right: 16px;
        color: #fff;
        background: #222;
        border-color: #444;
      }
      #toast {
        position: fixed;
        bottom: 24px;
        right: 24px;
        z-index: 500;
        background: var(--g);
        color: #06140b;
        font-weight: 700;
        border-radius: 9px;
        padding: 12px 18px;
        opacity: 0;
        transform: translateY(14px);
        pointer-events: none;
        transition: 0.25s;
      }
      #toast.show {
        opacity: 1;
        transform: none;
      }
      #top {
        position: fixed;
        bottom: 24px;
        left: 24px;
        z-index: 90;
        display: none;
      }
      #top.show {
        display: block;
      }
      @media (max-width: 900px) {
        .sk {
          grid-template-columns: repeat(2, 1fr);
        }
        .stats {
          grid-template-columns: repeat(2, 1fr);
        }
      }
      @media (max-width: 680px) {
        .wrap {
          width: calc(100% - 30px);
        }
        .sec {
          padding: 56px 0;
        }
        .burger {
          display: inline-grid;
          place-items: center;
        }
        .links {
          display: none;
          position: absolute;
          top: 70px;
          left: 0;
          right: 0;
          flex-direction: column;
          gap: 0;
          background: var(--s1);
          border-bottom: 1px solid var(--bd);
          padding: 10px 22px;
        }
        .links.open {
          display: flex;
        }
        .links a {
          display: block;
          padding: 12px 0;
          font-size: 14px;
        }
        .hg {
          grid-template-columns: 1fr;
          text-align: center;
          gap: 34px;
        }
        .ph {
          max-width: 240px;
          grid-row: 1;
        }
        .hd {
          margin-inline: auto;
        }
        .row,
        .facts {
          justify-content: center;
        }
        .hero h1 {
          letter-spacing: -1.5px;
        }
        .two,
        .sk,
        .pj,
        .ce {
          grid-template-columns: 1fr;
        }
        .ct {
          padding: 28px 16px;
        }
        .fi {
          justify-content: center;
          text-align: center;
        }
      }
    </style>
  </head>
  <body>
    <div id="bar"></div>
    <header>
      <div class="wrap nav">
        <a href="#inicio" class="logo">Portfólio</a>
        <nav aria-label="Menu principal">
          <ul class="links" id="links">
            <li><a href="#inicio">Início</a></li>
            <li><a href="#sobre">Sobre</a></li>
            <li><a href="#habilidades">Habilidades</a></li>
            <li><a href="#projetos">Projetos</a></li>
            <li><a href="#galeria">Atividades</a></li>
            <li><a href="#formacao">Formação</a></li>
            <li><a href="#certificados">Certificados</a></li>
            <li><a href="#contato">Contato</a></li>
          </ul>
        </nav>
        <div class="acts">
          <button class="ib" id="theme" aria-label="Alternar tema">☀</button>
          <button class="ib" id="adminBtn" aria-label="Área administrativa">⚙</button>
          <button class="ib burger" id="burger" aria-label="Abrir menu" aria-expanded="false">
            ☰
          </button>
        </div>
      </div>
    </header>

    <main>
      <section class="hero" id="inicio">
        <div class="wrap hg">
          <div class="reveal">
            <h1>
              Olá, sou <span class="g" id="hName">Bruno Henrique</span>.<br />Bem-vindo ao meu
              mundo!
            </h1>
            <p class="type" id="type"></p>
            <p class="hd" id="hDesc"></p>
            <div class="row">
              <a href="#projetos" class="btn bp">Ver meus projetos ↗</a>
              <a href="#contato" class="btn bo">Entrar em contato</a>
              <a href="#" id="resume" class="btn bo" target="_blank" rel="noopener" hidden
                >Baixar currículo ↓</a
              >
            </div>
            <div class="facts">
              <span>⌖ Sete Lagoas, MG</span><span>⌘ Tecnologia da Informação</span
              ><span>● Sempre aprendendo</span>
            </div>
          </div>
          <div class="ph reveal">
            <img src="Fotos do portfólio/perfil.jpeg" alt="Foto de Bruno Henrique" id="photo" />
            <div class="ini" id="ini" aria-hidden="true">BH</div>
          </div>
        </div>
        <div class="wrap stats" id="stats"></div>
      </section>

      <section class="sec" id="sobre">
        <div class="wrap">
          <h2>Sobre <span class="g">mim</span></h2>
          <p class="sub">Um pouco da minha trajetória na tecnologia.</p>
          <div class="two">
            <article class="card box reveal">
              <h3>Minha apresentação</h3>
              <p id="about"></p>
            </article>
            <article class="card box reveal">
              <h3>Meu objetivo</h3>
              <p id="goal"></p>
            </article>
          </div>
        </div>
      </section>

      <section class="sec" id="habilidades">
        <div class="wrap">
          <h2>Minhas <span class="g">habilidades</span></h2>
          <p class="sub">Tecnologias e conhecimentos desenvolvidos durante a formação.</p>
          <div class="sk" id="skills"></div>
        </div>
      </section>

      <section class="sec" id="projetos">
        <div class="wrap">
          <h2>Meus <span class="g">projetos</span></h2>
          <p class="sub">Trabalhos práticos feitos no curso, com as telas e arquivos reais.</p>
          <div class="pj" id="projects"></div>
        </div>
      </section>

      <section class="sec" id="galeria">
        <div class="wrap">
          <h2>Minhas <span class="g">atividades</span></h2>
          <p class="sub">
            Atividades práticas feitas no curso: código, redes, hardware e documentação. Clique em
            uma foto para ampliar.
          </p>
          <div class="fil" id="filters" role="group" aria-label="Filtrar atividades"></div>
          <div class="gal" id="gallery"></div>
        </div>
      </section>

      <section class="sec" id="formacao">
        <div class="wrap">
          <h2>Formação <span class="g">acadêmica</span></h2>
          <p class="sub">Minha jornada de aprendizado em Tecnologia da Informação.</p>
          <div class="tl">
            <div class="ti">
              <h3>Formação em Tecnologia da Informação</h3>
              <p>Senac — Sete Lagoas, Minas Gerais</p>
              <p>Conhecimentos técnicos e projetos práticos.</p>
            </div>
            <div class="ti">
              <h3>Projetos integradores</h3>
              <p>
                Suporte e manutenção de computadores, operação de redes e desenvolvimento de
                aplicativos.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section class="sec" id="certificados">
        <div class="wrap">
          <h2>Meus <span class="g">certificados</span></h2>
          <p class="sub">Cursos, qualificações e conquistas.</p>
          <div class="ce" id="certs"></div>
        </div>
      </section>

      <section class="sec" id="contato">
        <div class="wrap">
          <div class="card ct reveal">
            <h2>Vamos criar algo <span class="g">juntos?</span></h2>
            <p>
              Estou aberto a oportunidades, novos desafios e experiências que contribuam para o meu
              crescimento profissional.
            </p>
            <div class="row">
              <a class="btn bp" id="mail" href="#">✉ Enviar e-mail</a>
              <a class="btn bo" id="wpp" href="#" target="_blank" rel="noopener">WhatsApp ↗</a>
              <a class="btn bo" id="insta" href="#" target="_blank" rel="noopener">Instagram ↗</a>
            </div>
          </div>
        </div>
      </section>
    </main>

    <footer>
      <div class="wrap fi">
        <span>© <span id="year"></span> Bruno Henrique. Todos os direitos reservados.</span
        ><span>Feito com HTML, CSS e JavaScript.</span>
      </div>
    </footer>
    <a href="#inicio" class="btn bp" id="top" aria-label="Voltar ao topo">↑</a>

    <div class="modal" id="lb" role="dialog" aria-modal="true" aria-label="Foto ampliada">
      <button class="ib" id="lbClose" aria-label="Fechar">✕</button>
      <figure>
        <img id="lbImg" alt="" />
        <figcaption id="lbCap"></figcaption>
      </figure>
    </div>

    <div class="modal" id="modal" role="dialog" aria-modal="true" aria-labelledby="mt">
      <div class="mb">
        <div class="mh">
          <h2 id="mt">⚙ Painel administrativo</h2>
          <button class="ib" id="mClose" aria-label="Fechar">✕</button>
        </div>
        <div id="login">
          <p class="sub">Entre com sua conta de administrador.</p>
          <div class="fg">
            <label for="aEmail">E-mail</label
            ><input type="email" id="aEmail" autocomplete="username" />
          </div>
          <div class="fg">
            <label for="aPass">Senha</label
            ><input type="password" id="aPass" autocomplete="current-password" />
          </div>
          <p class="st" id="lStatus" aria-live="polite"></p>
          <button class="btn bp" id="loginBtn" type="button">Entrar no painel</button>
        </div>
        <div id="panel">
          <p class="st g">● Administrador autenticado.</p>
          <div class="fg"><label for="eName">Nome</label><input id="eName" /></div>
          <div class="fg">
            <label for="eDesc">Descrição inicial</label><textarea id="eDesc"></textarea>
          </div>
          <div class="fg">
            <label for="eAbout">Sobre mim</label><textarea id="eAbout"></textarea>
          </div>
          <div class="fg">
            <label for="eGoal">Objetivo profissional</label><textarea id="eGoal"></textarea>
          </div>
          <div class="fg">
            <label for="eSkills">Habilidades</label><textarea id="eSkills"></textarea
            ><small
              >Um bloco por categoria: "Categoria:" na primeira linha e um item por linha.</small
            >
          </div>
          <div class="fg">
            <label for="eProj">Projetos</label><textarea id="eProj"></textarea
            ><small>JSON: title, description, technologies, image, link.</small>
          </div>
          <div class="fg">
            <label for="eGal">Atividades</label><textarea id="eGal"></textarea
            ><small>JSON: src, title, category, text.</small>
          </div>
          <div class="fg">
            <label for="eCert">Certificados</label><textarea id="eCert"></textarea
            ><small>JSON: title, institution, date, link.</small>
          </div>
          <div class="fg">
            <label for="eRes">Link do currículo PDF</label
            ><input id="eRes" placeholder="arquivos/curriculo.pdf" />
          </div>
          <div class="fg">
            <label for="ePhoto">Caminho da foto</label
            ><input id="ePhoto" placeholder="Fotos do portfólio/perfil.jpeg" />
          </div>
          <div class="fg"><label for="eMail">E-mail</label><input type="email" id="eMail" /></div>
          <div class="fg"><label for="ePhone">Telefone com DDD</label><input id="ePhone" /></div>
          <div class="fg"><label for="eInsta">Instagram</label><input id="eInsta" /></div>
          <div class="row">
            <button class="btn bp" id="saveBtn" type="button">Salvar alterações</button
            ><button class="btn bo" id="logoutBtn" type="button">Sair do painel</button>
          </div>
          <p class="st" id="sStatus" aria-live="polite"></p>
        </div>
      </div>
    </div>
    <div id="toast" role="status" aria-live="polite"></div>

    <script>
      const SUPABASE_URL = "COLOQUE_AQUI_A_URL_DO_SEU_SUPABASE";
      const SUPABASE_ANON_KEY = "COLOQUE_AQUI_SUA_CHAVE_PUBLICA";
      const ADMIN_UID = "COLOQUE_AQUI_O_UUID_DO_ADMINISTRADOR";
      const configured =
        SUPABASE_URL.startsWith("https://") &&
        SUPABASE_ANON_KEY.length > 20 &&
        ![SUPABASE_URL, SUPABASE_ANON_KEY, ADMIN_UID].some((v) => v.includes("COLOQUE_AQUI"));
      const sb =
        configured && window.supabase
          ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
          : null;
      const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
      const $ = (id) => document.getElementById(id);

      const DEFAULT = {
        name: "Bruno Henrique",
        description:
          "Estudante de Tecnologia da Informação, interessado em desenvolvimento, suporte técnico, redes e soluções tecnológicas.",
        about:
          "Sou estudante de Tecnologia da Informação, com conhecimentos em montagem, manutenção e configuração de computadores, instalação de hardware e software e desenvolvimento de soluções tecnológicas. Tenho experiência acadêmica com algoritmos em Python, bancos de dados MySQL e sites com HTML, CSS e JavaScript, além de instalação, configuração e manutenção de redes. Ao longo da formação, os projetos práticos aprimoraram minhas habilidades técnicas, minha capacidade de resolver problemas e minha criatividade.",
        goal: "Estou sempre buscando aprender novas tecnologias, aperfeiçoar minhas habilidades e transformar conhecimento em soluções eficientes. Meu objetivo é crescer profissionalmente em Tecnologia da Informação, enfrentar novos desafios e contribuir com projetos que façam a diferença.",
        photo: "Fotos do portfólio/perfil.jpeg",
        resume: "",
        email: "bruh.bruno7mg@gmail.com",
        phone: "5531998213636",
        instagram: "https://www.instagram.com/brunosillva.06",
        skills: [
          {
            category: "Hardware e Suporte",
            items: [
              "Montagem de computadores",
              "Instalação de hardware e software",
              "Manutenção de computadores",
            ],
          },
          {
            category: "Redes de Computadores",
            items: [
              "Instalação de redes locais",
              "Manutenção de redes locais",
              "Sistemas operacionais de rede (servidores)",
              "Cisco Packet Tracer",
            ],
          },
          {
            category: "Programação e Dados",
            items: [
              "Python",
              "Algoritmos",
              "MySQL",
              "Banco de dados",
              "pytest",
              "Testes e implantação de aplicativos",
              "Aplicativos para desktop",
              "Aplicativos para internet",
            ],
          },
          {
            category: "Web e Design",
            items: [
              "HTML",
              "CSS",
              "JavaScript",
              "Estrutura de sites",
              "Imagens vetoriais e bitmap",
            ],
          },
          {
            category: "Ferramentas",
            items: ["VS Code", "Excel", "Canva (artes e design)", "Inteligência Artificial"],
          },
          {
            category: "Projetos Integradores",
            items: [
              "Suporte e Manutenção de Computadores",
              "Operação de Redes de Computadores",
              "Desenvolvimento de Aplicativos",
            ],
          },
        ],
        projects: [
          {
            title: "Visão Digital",
            description:
              "Site institucional acessível para uma organização de inclusão digital, com navegação simples e foco em acessibilidade.",
            technologies: ["HTML", "CSS", "JavaScript", "Acessibilidade"],
            image: "Fotos do portfólio/exercicio.png",
            link: "",
          },
          {
            title: "Planejamento de Redes",
            description:
              "Projeto de rede com três setores (Produção, Administração e Recepção), roteador, switches e endereçamento IP, simulado no Cisco Packet Tracer.",
            technologies: ["Redes", "Endereçamento IP", "Packet Tracer"],
            image: "Fotos do portfólio/redes.png",
            link: "",
          },
          {
            title: "Especificação de Requisitos (SRS)",
            description:
              "Documento de requisitos de software com sumário, referencial teórico, metodologia e resultados, seguindo a ABNT NBR 6027.",
            technologies: ["Documentação", "Requisitos", "ABNT"],
            image: "Fotos do portfólio/manutencao.png",
            link: "",
          },
          {
            title: "Planilha de Salários",
            description:
              "Planilha em Excel com cálculo de INSS por faixa, salário líquido, média, menor e maior salário.",
            technologies: ["Excel", "Fórmulas"],
            image: "Fotos do portfólio/execel.png",
            link: "",
          },
        ],
        gallery: [
          {
            src: "Fotos do portfólio/python.png",
            title: "Atividade em Python",
            category: "Programação",
            text: "Algoritmos e prática de programação.",
          },
          {
            src: "Fotos do portfólio/redes.png",
            title: "Topologia e redes",
            category: "Redes",
            text: "Estruturação e configuração de rede.",
          },
          {
            src: "Fotos do portfólio/redes foto.png",
            title: "Laboratório de redes",
            category: "Redes",
            text: "Registro prático de redes de computadores.",
          },
          {
            src: "Fotos do portfólio/manutencao.png",
            title: "Manutenção de computadores",
            category: "Hardware",
            text: "Suporte técnico e manutenção de hardware.",
          },
          {
            src: "Fotos do portfólio/execel.png",
            title: "Planilhas no Excel",
            category: "Ferramentas",
            text: "Fórmulas e cálculos tabulares.",
          },
          {
            src: "Fotos do portfólio/exercicio.png",
            title: "Exercício do curso",
            category: "Atividades",
            text: "Atividade prática realizada durante as aulas.",
          },
        ],
        certs: [],
      };

      let state = structuredClone(DEFAULT);
      let activeFilter = "Todas";

      function toast(msg) {
        const t = $("toast");
        t.textContent = msg;
        t.classList.add("show");
        clearTimeout(toast._tm);
        toast._tm = setTimeout(() => t.classList.remove("show"), 2600);
      }

      function renderAll() {
        $("hName").textContent = state.name || "Bruno Henrique";
        $("hDesc").textContent = state.description || "";
        $("about").textContent = state.about || "";
        $("goal").textContent = state.goal || "";

        const photo = $("photo");
        const ini = $("ini");
        const srcPhoto = state.photo || "Fotos do portfólio/perfil.jpeg";
        photo.style.display = "block";
        ini.style.display = "none";
        photo.src = srcPhoto;
        photo.onerror = () => {
          photo.style.display = "none";
          ini.style.display = "grid";
        };

        const res = $("resume");
        if (state.resume) {
          res.href = state.resume;
          res.hidden = false;
        } else {
          res.hidden = true;
        }

        const totalSkills = (state.skills || []).reduce((acc, g) => acc + (g.items?.length || 0), 0);
        $("stats").innerHTML = [
          { n: totalSkills, l: "Habilidades técnicas" },
          { n: (state.projects || []).length, l: "Projetos práticos" },
          { n: (state.gallery || []).length, l: "Atividades registradas" },
          { n: (state.certs || []).length, l: "Certificados" },
        ]
          .map((s) => `<div class="card stat reveal"><b>${s.n}</b><span>${s.l}</span></div>`)
          .join("");

        $("skills").innerHTML = (state.skills || [])
          .map(
            (g) => `
          <article class="card skc reveal">
            <h3>${g.category}</h3>
            <ul class="tags">${(g.items || []).map((i) => `<li class="tag">${i}</li>`).join("")}</ul>
          </article>`
          )
          .join("");

        $("projects").innerHTML = (state.projects || [])
          .map(
            (p) => `
          <article class="card pc reveal">
            ${
              p.image
                ? `<img src="${p.image}" alt="${p.title}" loading="lazy" />`
                : `<div class="pl">⌘</div>`
            }
            <div class="pb">
              <h3>${p.title}</h3>
              <p>${p.description}</p>
              <div class="pt">${(p.technologies || []).map((t) => `<span>${t}</span>`).join("")}</div>
              ${p.link ? `<a class="pl2" href="${p.link}" target="_blank" rel="noopener">Abrir projeto ↗</a>` : ""}
            </div>
          </article>`
          )
          .join("");

        const cats = ["Todas", ...new Set((state.gallery || []).map((g) => g.category).filter(Boolean))];
        $("filters").innerHTML = cats
          .map(
            (c) =>
              `<button type="button" class="${c === activeFilter ? "on" : ""}" data-cat="${c}">${c}</button>`
          )
          .join("");

        $("filters")
          .querySelectorAll("button")
          .forEach((btn) => {
            btn.onclick = () => {
              activeFilter = btn.dataset.cat;
              renderAll();
            };
          });

        const items =
          activeFilter === "Todas"
            ? state.gallery || []
            : (state.gallery || []).filter((g) => g.category === activeFilter);

        $("gallery").innerHTML = items
          .map(
            (g) => `
          <button type="button" class="card gi reveal" data-src="${g.src}" data-title="${g.title}" data-text="${g.text || ""}">
            <figure>
              <img src="${g.src}" alt="${g.title}" loading="lazy" />
              <figcaption><strong>${g.title}</strong><small>${g.category || ""}</small></figcaption>
            </figure>
          </button>`
          )
          .join("");

        $("gallery")
          .querySelectorAll(".gi")
          .forEach((el) => {
            el.onclick = () => {
              $("lbImg").src = el.dataset.src;
              $("lbImg").alt = el.dataset.title;
              $("lbCap").textContent = el.dataset.text
                ? `${el.dataset.title} — ${el.dataset.text}`
                : el.dataset.title;
              $("lb").classList.add("open");
            };
          });

        $("certs").innerHTML = (state.certs || []).length
          ? state.certs
              .map(
                (c) => `
            <article class="card cert reveal">
              <i>★</i>
              <div>
                <h3>${c.title}</h3>
                <p>${c.institution || ""} ${c.date ? "• " + c.date : ""}</p>
                ${c.link ? `<a href="${c.link}" target="_blank" rel="noopener">Ver certificado ↗</a>` : ""}
              </div>
            </article>`
              )
              .join("")
          : `<p class="sub">Certificados em atualização.</p>`;

        $("mail").href = state.email ? `mailto:${state.email}` : "#contato";
        $("wpp").href = state.phone ? `https://wa.me/${state.phone}` : "#contato";
        $("insta").href = state.instagram || "#contato";
        $("year").textContent = new Date().getFullYear();

        observeReveals();
      }

      function observeReveals() {
        const els = document.querySelectorAll(".reveal");
        if (reduce || !("IntersectionObserver" in window)) {
          els.forEach((e) => e.classList.add("on"));
          return;
        }
        const io = new IntersectionObserver(
          (entries) => {
            entries.forEach((en) => {
              if (en.isIntersecting) {
                en.target.classList.add("on");
                io.unobserve(en.target);
              }
            });
          },
          { threshold: 0.08 }
        );
        els.forEach((e) => io.observe(e));
      }

      const phrases = [
        "Desenvolvimento & Web",
        "Redes de Computadores",
        "Hardware & Suporte Técnico",
        "Soluções em TI",
      ];
      let pi = 0,
        ci = 0,
        del = false;
      function typeLoop() {
        const el = $("type");
        if (!el) return;
        const word = phrases[pi];
        el.textContent = word.slice(0, ci);
        if (!del && ci < word.length) {
          ci++;
          setTimeout(typeLoop, 85);
        } else if (!del && ci === word.length) {
          del = true;
          setTimeout(typeLoop, 1400);
        } else if (del && ci > 0) {
          ci--;
          setTimeout(typeLoop, 45);
        } else {
          del = false;
          pi = (pi + 1) % phrases.length;
          setTimeout(typeLoop, 300);
        }
      }

      window.addEventListener("scroll", () => {
        const h = document.documentElement.scrollHeight - window.innerHeight;
        $("bar").style.width = h > 0 ? `${(window.scrollY / h) * 100}%` : "0%";
        $("top").classList.toggle("show", window.scrollY > 400);
      });

      $("theme").onclick = () => {
        document.body.classList.toggle("light");
        $("theme").textContent = document.body.classList.contains("light") ? "☾" : "☀";
      };

      $("burger").onclick = () => {
        const open = $("links").classList.toggle("open");
        $("burger").setAttribute("aria-expanded", String(open));
      };
      $("links")
        .querySelectorAll("a")
        .forEach((a) => {
          a.onclick = () => $("links").classList.remove("open");
        });

      $("lbClose").onclick = () => $("lb").classList.remove("open");
      $("lb").onclick = (e) => {
        if (e.target === $("lb")) $("lb").classList.remove("open");
      };

      $("adminBtn").onclick = () => {
        if (!sb) {
          toast("Configure o Supabase no código para usar o painel.");
          return;
        }
        $("modal").classList.add("open");
      };
      $("mClose").onclick = () => $("modal").classList.remove("open");
      $("modal").onclick = (e) => {
        if (e.target === $("modal")) $("modal").classList.remove("open");
      };

      renderAll();
      typeLoop();
    </script>
  </body>
</html>