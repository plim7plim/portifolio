/* =========================================================
   Troca de idioma (Português / Français)
   - Os textos em português são lidos do próprio HTML (data-i18n)
   - Os textos em francês ficam no objeto "fr" abaixo
   - A escolha fica salva no navegador (localStorage)
   - Ao trocar, dispara o evento "i18n:change" no document
   ========================================================= */

const STORAGE_KEY = "idioma";

const textos = {
  pt: {
    "nav.fun": "Diversão :)",
    "fun.eyebrow": "Além do código",
    "fun.title": "Diversão :)",
    "fun.description": "Filmes, música e o que eu gosto de fazer quando não estou programando. Pode entrar, escolher uma playlist e discordar das minhas notas.",
    "fun.navigation": "Explorar diversão",
    "fun.cinema": "Meu cinema",
    "fun.music": "Minha trilha sonora",
    "rec.title": "Me recomenda uma música",
    "rec.intro": "Meu gosto musical é impecável, mas pode tentar melhorar ele kkkkk",
    "rec.name": "Seu nome ou apelido",
    "rec.track": "Música",
    "rec.artist": "Artista",
    "rec.link": "Link da faixa no Spotify (opcional)",
    "rec.send": "Recomendar música",
    "rec.wall": "O que vocês indicaram",
    "rec.empty": "Ainda não tem indicação. Qual música abre a fila?",
    "rec.notice": "Seu nome e sua indicação vão aparecer neste mural público.",
    "rec.invalid": "Cole o link de uma música do Spotify ou deixe o campo vazio.",
    "rec.duplicate": "Essa música já está no mural. Manda outra!",
    "rec.sent": "Valeu pela indicação! Já entrou no mural.",
    "rec.error": "Não consegui salvar a indicação. Tente novamente.",
    "rec.offline": "O mural de músicas está indisponível. Recarregue a página.",
    "rec.listen": "Abrir no Spotify",
    "rec.search": "Buscar no Spotify",
    "music.hide": "Fechar player",
    "music.french": "Se eu cantar junto, conta como estudar francês?",
    "music.personal": "Se quiser me conhecer, dá play nessa aqui ;)",
    "music.silent": "Até eu preciso de silêncio às vezes.",
    "music.now": "Ouvindo agora",
    "music.empty": "Nada por aqui por enquanto.",
    "music.error": "Spotify indisponível no momento.",
    "music.disconnected": "Minhas escutas estão indisponíveis por enquanto. Você ainda pode conferir as playlists acima.",
    "music.localConnected": "Conectado nesta prévia local. Esta conexão ainda precisa ser configurada no servidor para aparecer no site público.",
    "film.pause": "Pausar carrossel",
    "film.play": "Iniciar carrossel",
    "film.movie": "Filme",
    "film.series": "Série",
    "film.anime": "Anime",
    "film.pick": "Escolha minha",
    "film.five": "Cinema absoluto.",
    "film.four": "Bom pra caramba",
    "film.three": "Dá pra assistir",
    "film.two": "Era melhor ter ido dormir",
    "film.one": "Quero minhas horas de volta",
    "film.zero": "Ainda não dei nota",
    "film.latest": "O último que eu vi",
    "sak.title": "Sák Fácil · Portal de parceiros",
    "sak.kind": "Aplicação web · Corban financeiro",
    "sak.desc": "Portal para a operação de correspondentes bancários, com propostas, clientes, comissões, relatórios, metas e capacitação de parceiros. Interface responsiva e publicação na Locaweb, com testes automatizados antes do deploy.",
    "sak.preview": "Capturas reais do ambiente demonstrativo, com dados fictícios.",
    "sak.open": "Abrir portal de parceiros Sák Fácil",
    "sak.case.context.label": "Contexto e operação",
    "sak.case.context.body": "Centralizar o trabalho de um corban financeiro: acompanhar propostas de compra de dívida e gestão de crédito, organizar clientes e vendedores e consultar produção, comissões e metas. O portal também reúne treinamentos, materiais de marketing, calendário e premiações.",
    "sak.case.architecture.label": "Implementação",
    "sak.case.architecture.body": "Frontend em HTML, CSS e JavaScript puro. Em produção, a API usa PHP 8.3 e MySQL na Locaweb; o ambiente local usa Node.js e SQLite. As duas implementações mantêm as regras de validação, permissões e cálculo de comissões em paridade.",
    "sak.case.access.label": "Perfis e rastreabilidade",
    "sak.case.access.body": "Permissões por perfil para administrador, operacional, gerente do corban e vendedor. Ajustes manuais de comissão registram usuário, data e motivo no histórico da proposta. A interface adapta o menu e as tabelas para o celular.",
    "sak.case.ci.label": "CI: testes para reduzir regressões",
    "sak.case.ci.body": "O comando npm test sobe um servidor Node com banco temporário e executa testes de ponta a ponta no Chrome com Playwright. O GitHub Actions executa os testes, gera o pacote PHP e confere a sintaxe com php -l. O job de publicação depende do sucesso desses checks: se falharem, o deploy não é executado. Isso reduz o risco de publicar mudanças que quebrem os fluxos existentes.",
    "sak.case.verify.label": "O que as prévias mostram",
    "sak.case.verify.body": "As imagens exibem a aplicação real em um ambiente demonstrativo, com nomes, propostas e valores fictícios. O portal publicado exige acesso autorizado para consultar a operação. A documentação e o código local foram usados para conferir a arquitetura e a configuração da CI.",
    "gallery.sakfacil.0": "Dashboard · dados fictícios",
    "gallery.sakfacil.1": "Gestão de propostas · dados fictícios",
    "gallery.sakfacil.2": "Treinamentos de parceiros · demonstração",
    "gallery.sakfacil.3": "Tela de acesso ao portal",

    "project.closeDetails": "Fechar detalhes",
    "lab.title": "Laboratório de cibersegurança · DIO",
    "lab.desc":
      "Desafio guiado da DIO em laboratório local isolado: identificação de serviços, testes de credenciais com Medusa e enumeração SMB em uma VM Metasploitable 2. O relatório distingue os resultados confirmados dos testes HTTP inconclusivos.",
    "lab.preview":
      "Captura real da listagem de compartilhamentos SMB no Kali Linux.",
    "lab.kind": "Estudo guiado · DIO",

    "gallery.appUEG.2": "Busca por nome",
    "photos.ueg2":
      "Calculadora acadêmica real, executada a partir do código do repositório.",

    "photos.grafnaLoki": "Código-fonte real do controller da API Java.",
    "photos.projeto_go_alura": "Código-fonte real das rotas da API em Go.",
    "photos.aulasUEG":
      "Código-fonte real de um exercício de sequência Tribonacci.",
    "photos.botIA":
      "Manifesto real das dependências do Bot IA; não é prévia da aplicação.",
    "photos.metasDiarias":
      "Código-fonte real da lógica de progresso; demo público indisponível.",

    "recent.whoiswho.caption":
      "Prévia real do modo local, sem perfis ou votos.",
    "recent.whoiswho.preview":
      "Interface real do Who’s Who em modo local, sem participantes",
    "recent.whoiswho.kind": "React · TypeScript · Supabase",
    "recent.whoiswho.desc":
      "Feed de enquetes sociais com perfis, confirmação de voto, Top 3 e destaques da rodada. Inclui visualização compacta para compartilhar resultados.",
    "recent.whoiswho.label0": "Problema",
    "recent.whoiswho.body0":
      "Criar um espaço de perguntas e votação entre participantes, com resultados fáceis de acompanhar.",
    "recent.whoiswho.label1": "Implementação",
    "recent.whoiswho.body1":
      "Interface em React e TypeScript com Supabase para perfis, fotos, votos e atualizações Realtime. O schema aplica voto único por identidade, impede votar em si mesmo e define políticas RLS.",
    "recent.whoiswho.label2": "Como verificar",
    "recent.whoiswho.body2":
      "TypeScript, build e 15 testes locais passaram nesta revisão. A captura usa o modo local, sem dados de participantes; esse modo não compartilha votos entre dispositivos. O README explica a configuração do Supabase e os limites da identidade anônima.",

    "recent.skills.react":
      "Enquetes, componentes e resultados com Supabase Realtime.",

    "dioCyber.heading": "Bootcamp",
    "dioCyber.title": "Santander — Cibersegurança do Zero à Prática",
    "dioCyber.desc":
      "Bootcamp introdutório sobre proteção de sistemas e dados, identificação de vulnerabilidades e resposta a incidentes. A trilha aborda fundamentos de IA, Linux, Kali Linux, Medusa e Python.",
    "dioCyber.hours": "DIO · Santander · 37 horas",
    "dioCyber.started": "Iniciado em 19/10/2026",

    "gallery.title": "Imagens do projeto",
    "gallery.role": "carrossel",
    "gallery.previous": "Imagem anterior",
    "gallery.next": "Próxima imagem",
    "gallery.show": "Ver imagem",
    "gallery.appUEG.0": "Colegas por ano de ingresso",
    "gallery.appUEG.1": "Perfil do usuário",
    "gallery.soumaisblu-cadastro.0": "Apresentação da parceria",
    "gallery.soumaisblu-cadastro.1": "Formulário de parceiros",
    "gallery.lpTim.0": "Página de planos",
    "gallery.lpTim.1": "Detalhes de uma oferta",
    "gallery.portalUEG.0": "Lista de projetos acadêmicos",
    "gallery.portalUEG.1": "Página de um projeto de pesquisa",
    "gallery.brillare2.0": "Catálogo de produtos",
    "gallery.brillare2.1": "Filtro de anéis",
    "summary.roleValue": "Desenvolvedor Full Stack Júnior",
    "p3.tech2": "Filtros e eventos",
    "p3.desc":
      "Catálogo de joias com filtros por categoria e seleção de produtos. Desenvolvido para uma vendedora com HTML, CSS e JavaScript, com hospedagem no Vercel.",
    "p2.desc":
      "Exercícios acadêmicos de JavaScript sobre variáveis, funções, operadores, vetores e lógica de programação.",
    "p1.desc":
      "Portal acadêmico com projetos de pesquisa e extensão da UEG, filtros por categoria e acesso a materiais. Desenvolvido na extensão de Algoritmos e Lógica de Programação.",
    "nav.courses": "Formação",
    "hero.role": "Desenvolvedor Full Stack Júnior",
    "lpBlu.case.problem":
      "Orientar empresas e profissionais interessados em uma parceria até o cadastro e explicar as próximas etapas do atendimento.",
    "lpBlu.case.implementation":
      "Interface em HTML, CSS e JavaScript com apresentação da parceria, formulário dividido em dados, contatos, perfil da operação e observações, além de preferências de cookies e links para as políticas.",
    "lpBlu.case.verification":
      "Explore a página e os campos do cadastro. O envio faz parte do atendimento comercial; não é necessário enviar dados para conhecer a interface.",
    "lpBlu.case.visit": "Explorar página publicada",

    "lpBlu.open": "Abrir LP SOU + BLU",
    "lpBlu.preview": "Página de cadastro de parceiros da SOU + BLU",
    "lpBlu.kind": "Landing page · Site publicado",
    "lpBlu.desc":
      "Página de cadastro de parceiros da SOU + BLU, com apresentação da parceria, formulário organizado por etapas de informação e preferências de cookies.",
    "lpBlu.form": "Formulário de parceiros",
    "lpBlu.responsive": "Design responsivo",

    "hero.photoHint": "dá um cliquezinho aqui :)",
    "oikawa.show": "Mostrar Oikawa",
    "oikawa.more": "Ocultar fotos do Oikawa",
    "oikawa.gallery": "Fotos do Oikawa",
    "oikawa.close": "Fechar fotos",
    "oikawa.source": "Arte adicional · Haikyu!! Touch the Dream",
    "route.label": "Explorar projetos por área",
    "route.interface": "Interface",
    "route.data": "Dados e APIs",
    "route.observation": "Observabilidade",
    "about.p1":
      "Sou <strong>Plínio Peixoto dos Santos</strong>, de Itaberaí, Goiás. Comecei a programar aos 17 anos. Na UEG, criei o Arquivo 7, um jogo de investigação para receber os calouros.",
    "education.software.desc":
      "Graduação em andamento na UniCesumar. Atualmente no 6º período.",
    "education.internet.desc":
      "Tecnólogo em andamento na UEG. Atualmente no 2º período.",
    "summary.focusLabel": "Em estudo",
    "exp2.desc":
      "Emissão de notas fiscais, uso de SAP, controle de cargas e apoio às rotinas de faturamento e logística.",
    "hero.ctaProjects": "Ver projetos",
    "courses.title": "Formação",
    "c8.title": "Cursos Alura · coleção de comprovantes",
    "skills.heading": "Tecnologias em projetos",
    "skills.note":
      "Aplicações verificáveis no código. Cursos e assuntos em estudo estão na formação.",
    "skills.tech.0": "HTML, CSS e JavaScript",
    "skills.use.0": "Interfaces de turmas, tarefas e materiais.",
    "skills.tech.1": "Java e Spring Boot",
    "skills.use.1":
      "API de cursos organizada em controller, service e repository.",
    "skills.tech.2": "Logs e métricas",
    "skills.use.2":
      "Logback com saída JSON e Loki; integração de métricas com Prometheus.",
    "skills.tech.3": "PHP e MySQL",
    "skills.use.3":
      "API com PDO, sessões, permissões por empresa e proteção CSRF.",
    "skills.tech.4": "Dados e autenticação",
    "skills.use.4":
      "Supabase para autenticação, persistência e políticas RLS no schema.",
    "skills.tech.5": "Importação de contatos",
    "skills.use.5":
      "Leitura CSV/XLSX, normalização de telefones e remoção de duplicados.",
    "exp3.role": "Desenvolvedor Full Stack Júnior",
    "case.appUEG.0.label": "Problema",
    "case.appUEG.0.body":
      "Centralizar avisos, tarefas e materiais das turmas da UEG.",
    "case.appUEG.1.label": "Escopo implementado",
    "case.appUEG.1.body":
      "Turmas, mural, tarefas com entrega pessoal e biblioteca por disciplina, com autenticação via Supabase.",
    "case.appUEG.2.label": "Decisão técnica",
    "case.appUEG.2.body":
      "Frontend estático sem build; o schema SQL define políticas RLS para acesso aos dados, além das verificações da interface.",
    "case.appUEG.3.label": "Como verificar",
    "case.appUEG.3.body":
      "Abra o projeto para acessar o login. No repositório, examine tarefas.html, js/tarefas.js e schema.sql para conferir telas, persistência e regras declaradas.",
    "case.appUEG.4.label": "Limitações",
    "case.appUEG.4.body":
      "As telas internas exigem autenticação. Consulte o repositório para conhecer os fluxos e a implementação das regras de acesso.",
    "preview.caption.appUEG":
      "Prévias reais da área autenticada: colegas, busca e perfil.",
    "case.grafnaLoki.0.label": "Problema",
    "case.grafnaLoki.0.body":
      "Investigar o comportamento de uma API de cursos por meio de logs e métricas.",
    "case.grafnaLoki.1.label": "Escopo implementado",
    "case.grafnaLoki.1.body":
      "Projeto de estudo com Spring Boot, camadas controller/service/repository, tratamento de erros e dependências de Actuator e Prometheus.",
    "case.grafnaLoki.2.label": "Decisão técnica",
    "case.grafnaLoki.2.body":
      "Logback separa saída JSON no console e envio ao Loki, com rótulos de aplicação, host e nível para organizar os registros.",
    "case.grafnaLoki.3.label": "Como verificar",
    "case.grafnaLoki.3.body":
      "Consulte pom.xml, src/main/resources/logback.xml e CursoController.java. O arquivo de teste existente verifica o carregamento do contexto.",
    "case.grafnaLoki.4.label": "Limitações",
    "case.grafnaLoki.4.body":
      "Projeto de estudo sem demonstração pública. PostgreSQL e Loki exigem ambiente configurado; o teste de contexto não cobre todos os endpoints.",
    "preview.caption.grafnaLoki":
      "Evidência disponível: código de logs e métricas",
    "case.lpPulse.0.label": "Problema",
    "case.lpPulse.0.body":
      "Reunir acesso de clientes, contatos, solicitações e campanhas SMS por empresa.",
    "case.lpPulse.1.label": "Escopo implementado",
    "case.lpPulse.1.body":
      "Landing page, painel de clientes e administração; API PHP/MySQL, importação CSV/XLSX e integração SMS com a chipeira.",
    "case.lpPulse.2.label": "Decisão técnica",
    "case.lpPulse.2.body":
      "A API deriva a empresa da sessão e guarda a chave da integração no servidor. Mutações autenticadas exigem token CSRF.",
    "case.lpPulse.3.label": "Como verificar",
    "case.lpPulse.3.body":
      "Examine backend/src/PanelApi.php, backend/src/SmsBilling.php e backend/tests. O teste de importação cobre normalização, duplicados e arquivos CSV/XLSX.",
    "case.lpPulse.4.label": "Limitações",
    "case.lpPulse.4.body":
      "A execução completa exige PHP e MySQL configurados. As integrações de SMS e pagamentos dependem de configuração própria e dos respectivos provedores.",
    "preview.caption.lpPulse":
      "Prévia da landing page · painel documentado no código",
    "p7.desc":
      "Mural acadêmico da UEG com avisos, tarefas, horários e diretório de colegas. A área de colegas permite buscar nomes, organizar por ingresso e acessar perfis.",
    "update.8":
      "Landing page e painel com API PHP/MySQL para clientes, contatos e campanhas SMS. Inclui importação CSV/XLSX e administração.",
    "credential.topics": "Explorar assuntos deste conjunto",
    "education.selected": "Cursos selecionados · Java, backend e fundamentos",
    "education.note":
      "Comprovantes de cursos, separados da experiência prática. Os assuntos da DIO pertencem ao mesmo conjunto de 31 certificados.",
    "education.full": "Ver formação completa",
    "education.complementary": "Formação complementar",
    "guestbook.disclosure": "Mural de visitantes · ver e deixar comentários",
    "guestbook.subtitle": "Espaço para opiniões pessoais sobre o portfólio.",
    "a11y.menuOpen": "Abrir menu",
    "a11y.menuClose": "Fechar menu",
    "form.tooLong": "Use até 80 caracteres no nome e 1.200 no comentário.",
    "credential.open": "Ver comprovantes",
    "audit.badge.pulse": "Aplicação web · Painel e API",
    "audit.pulse.0.label": "Problema",
    "audit.pulse.0.body":
      "Reunir acesso de clientes, contatos, solicitações e campanhas SMS em um painel conectado aos dados de cada empresa.",
    "audit.pulse.1.label": "Implementação",
    "audit.pulse.1.body":
      "Frontend em HTML, CSS e JavaScript; API PHP com PDO e MySQL, sessões, permissões por empresa e proteção CSRF. Inclui importação CSV/XLSX e integração de campanhas SMS com a chipeira.",
    "audit.pulse.2.label": "Como verificar",
    "audit.pulse.2.body":
      "Examine backend/src/PanelApi.php, backend/src/SmsBilling.php e os testes em backend/tests. A execução completa exige PHP e banco configurados; pagamentos reais dependem de um provedor.",
    "exp3.desc":
      "Desenvolvimento e manutenção de interfaces para a Blu Promotora.",
    "audit.work3": "Manutenção e ajustes em telas específicas.",
    "audit.work2": "Criação de páginas web para a empresa.",
    "audit.work1": "Refatoração e documentação de código.",
    "audit.comments": "Comentários dos visitantes",
    "nav.socials": "Contato",
    "audit.experience":
      "Escopo de atuação: manutenção de interfaces, refatoração, documentação e páginas web para a empresa.",
    "design.unavailable": "Demo público indisponível · Código disponível",
    "p8.desc":
      "Aplicação para acompanhar metas diárias, desenvolvida com TypeScript e React com auxílio de IA. O código está disponível para consulta; o demo exige autenticação.",
    "socials.subtitle":
      "Encontre meu código, acompanhe minha trajetória ou entre em contato para conversar sobre oportunidades.",
    "audit.personal": "Além do código: interesses e redes pessoais",
    "audit.credentialProof":
      "Comprovante ainda não disponibilizado neste portfólio.",
    "audit.credentialDone": "Certificação concluída",
    "audit.otherProjects": "Explorar os outros 17 projetos",
    "update.2":
      "Projetos selecionados com contexto, decisões técnicas e links para demonstração ou código. Outros trabalhos estão disponíveis ao final da seleção.",
    "audit.open.metasDiarias": "Abrir Metas",
    "audit.preview.metasDiarias": "Prévia da interface de Metas",
    "audit.open.botIA": "Abrir Bot IA",
    "audit.preview.botIA": "Prévia da interface de Bot IA",
    "audit.open.aulasUEG": "Abrir Aulas da UEG",
    "audit.preview.aulasUEG": "Prévia da interface de Aulas da UEG",
    "audit.java.2.body":
      "Examine pom.xml, logback.xml e CursoController.java. Há um teste de contexto; a presença dele não equivale a uma suíte completa de testes da API.",
    "audit.java.2.label": "Como verificar",
    "audit.java.1.body":
      "Spring Boot com camadas de controller, service e repository. O projeto reúne Logback/Loki, Actuator e integração de métricas com Prometheus.",
    "audit.java.1.label": "Implementação",
    "audit.java.0.body":
      "Explorar como investigar o comportamento de uma API de cursos além das respostas HTTP.",
    "audit.java.0.label": "Problema",
    "audit.badge.java": "Estudo de backend",
    "audit.open.grafnaLoki": "Abrir Observabilidade com Java",
    "audit.preview.grafnaLoki":
      "Prévia da interface de Observabilidade com Java",
    "audit.go.2.body":
      "main_test.go contém testes de handlers com httptest e testify. O workflow go.yml configura PostgreSQL e executa os testes no GitHub Actions; o resultado da execução deve ser consultado no repositório.",
    "audit.go.2.label": "Como verificar",
    "audit.go.1.body":
      "Gin organiza as rotas HTTP e GORM conecta os modelos ao PostgreSQL. O código inclui operações de consulta, edição e exclusão.",
    "audit.go.1.label": "Implementação",
    "audit.go.0.body":
      "Praticar uma API de cadastro e consulta de alunos com persistência e testes de rotas.",
    "audit.go.0.label": "Problema",
    "audit.badge.go": "Estudo guiado · Alura",
    "audit.open.projeto_go_alura": "Abrir API de alunos em Go",
    "audit.preview.projeto_go_alura":
      "Prévia da interface de API de alunos em Go",
    "audit.open.ueg2": "Abrir Práticas de programação UEG",
    "audit.preview.ueg2": "Prévia da interface de Práticas de programação UEG",
    "audit.codeEvidence": "Examinar código e documentação",
    "audit.mural.2.body":
      "O demo público começa no login. O README descreve os fluxos; schema.sql e js/tarefas.js permitem examinar o modelo de dados e a implementação.",
    "audit.mural.2.label": "Como verificar",
    "audit.mural.1.body":
      "HTML, CSS e JavaScript com Supabase. O repositório inclui autenticação, turmas, tarefas, materiais e políticas de acesso no banco.",
    "audit.mural.1.label": "Implementação",
    "audit.mural.0.body":
      "Centralizar avisos, atividades e materiais das turmas em um único ambiente.",
    "audit.mural.0.label": "Problema",
    "audit.case": "Entenda a implementação",
    "audit.badge.mural": "Aplicação acadêmica",
    "audit.open.appUEG": "Abrir Mural UEG",
    "audit.preview.appUEG": "Mural UEG: página de colegas na versão atual.",
    "audit.open.landingPageBlu": "Abrir Site Blu",
    "audit.preview.landingPageBlu": "Prévia da interface de Site Blu",
    "audit.open.jogo.numero.secreto": "Abrir Jogo Do Número Secreto",
    "audit.preview.jogo.numero.secreto":
      "Prévia da interface de Jogo Do Número Secreto",
    "audit.open.brillare2": "Abrir Brillare Jóias",
    "audit.preview.brillare2": "Prévia da interface de Brillare Jóias",
    "audit.open.portalUEG": "Abrir Portal UEG",
    "audit.preview.portalUEG": "Prévia da interface de Portal UEG",
    "audit.open.lpTim": "Abrir TIM Ultrafibra",
    "audit.preview.lpTim": "Prévia da interface de TIM Ultrafibra",
    "audit.open.lpPulse": "Abrir Pulse",
    "audit.preview.lpPulse": "Prévia da interface de Pulse",
    "hero.ctaCv": "Ver currículo",
    "about.p3":
      "Hoje estudo segurança na AWS, serviços do Azure e agentes de IA. Também estudo francês.",
    "hero.tagline":
      "Na Blu Promotora, desenvolvo interfaces web. No Sák Fácil, conectei o portal de parceiros a uma API em PHP e MySQL para acompanhar propostas e comissões.",
    "audit.avatar": "Avatar de Plínio Peixoto",
    "hero.photoAlt": "Retrato de Plínio Peixoto",
    "design.more": "Ler mais",
    "design.less": "Recolher",
    "form.loading": "Carregando comentários…",
    "form.loadError": "Os comentários estão temporariamente indisponíveis.",
    "form.sending": "Enviando…",
    "form.sent": "Comentário enviado. Obrigado!",
    "form.sendError": "Não foi possível enviar o comentário. Tente novamente.",
    "page.title": "Plínio Peixoto | Desenvolvedor Full Stack Júnior",
    "form.fillAll": "Preencha todos os campos.",
    "c9.title": "Bootcamp backend · Ada Tech",
    "dioCyber.status": "Concluído",
    "dioCyber.certificates": "Explorar os 31 certificados da trilha",
    "certificate.catalog": "Ver catálogo de certificados",
    "dioCyber.search": "Buscar por assunto",
    "dioCyber.example": "Ex.: Linux, Python, pentest",
    "dioCyber.results": "Certificados encontrados",
    "dioCyber.empty": "Nenhum certificado encontrado.",
    "dioCyber.mainCertificate": "Ver certificado de conclusão",
    "dioCyber.groupSecurity": "Segurança e pentest · 14",
    "dioCyber.groupLinux": "Fundamentos, redes e Linux · 10",
    "dioCyber.groupAI": "IA e agentes · 7",
  },
  fr: {
    "nav.fun": "Détente :)",
    "fun.eyebrow": "Au-delà du code",
    "fun.title": "Détente :)",
    "fun.description": "Films, musique et ce que j’aime faire quand je ne programme pas. Entrez, choisissez une playlist et contestez mes notes.",
    "fun.navigation": "Explorer les loisirs",
    "fun.cinema": "Mon cinéma",
    "fun.music": "Ma bande-son",
    "rec.title": "Tu me conseilles un morceau ?",
    "rec.intro": "Mes goûts musicaux sont parfaits, mais tu peux toujours essayer de les améliorer mdr",
    "rec.name": "Ton prénom ou pseudo",
    "rec.track": "Titre",
    "rec.artist": "Artiste",
    "rec.link": "Lien du morceau sur Spotify (facultatif)",
    "rec.send": "Recommander",
    "rec.wall": "Vos recommandations",
    "rec.empty": "Aucune suggestion pour le moment. Quel titre pour commencer ?",
    "rec.notice": "Ton nom et ta suggestion seront visibles sur ce mur public.",
    "rec.invalid": "Colle le lien d’un morceau Spotify ou laisse le champ vide.",
    "rec.duplicate": "Ce morceau est déjà ici. Propose un autre titre !",
    "rec.sent": "Merci ! Ta suggestion est sur le mur.",
    "rec.error": "Impossible d’enregistrer la suggestion. Réessaie.",
    "rec.offline": "Le mur est indisponible. Recharge la page.",
    "rec.listen": "Ouvrir Spotify",
    "rec.search": "Chercher sur Spotify",
    "music.embed": "Écouter ici",
    "music.hide": "Fermer le lecteur",
    "music.open": "Ouvrir Spotify",
    "music.french": "Si je chante avec, ça compte comme un cours de français ?",
    "music.personal": "Pour mieux me connaître, lance cette playlist ;)",
    "music.jump": "Ma bande-son",
    "music.choose": "Choisis la bande-son",
    "music.heading": "sans musique, je ne fais rien",
    "music.caption": "La meilleure playlist pour coder ? Celle-ci.",
    "music.tracks": "Mon obsession du moment",
    "music.artists": "Artistes préférés",
    "music.recent": "Écoutes récentes",
    "music.settings": "Connecter mon Spotify",
    "music.out": "Déconnecter Spotify",
    "music.privacy": "Cette connexion concerne uniquement l’aperçu local. Pour afficher le titre en cours, l’historique et les favoris sur le site public, l’intégration doit aussi être configurée sur le serveur.",
    "music.silent": "Même moi, j’ai parfois besoin de silence.",
    "music.now": "En écoute",
    "music.empty": "Rien à afficher pour le moment.",
    "music.error": "Spotify est indisponible pour le moment.",
    "music.disconnected": "Mes écoutes sont indisponibles pour le moment. Les playlists ci-dessus restent accessibles.",
    "music.localConnected": "Connecté dans cet aperçu local. La connexion doit aussi être configurée sur le serveur pour apparaître sur le site public.",
    "film.pause": "Suspendre le défilement",
    "film.play": "Démarrer le défilement",
    "film.movie": "Film",
    "film.series": "Série",
    "film.anime": "Anime",
    "film.prev": "Précédent",
    "film.next": "Suivant",
    "film.search": "Rechercher par titre",
    "film.pick": "Mon choix",
    "film.five": "Du grand cinéma.",
    "film.four": "Vraiment trop bien",
    "film.three": "Ça se regarde",
    "film.two": "J’aurais mieux fait de dormir",
    "film.one": "Rendez-moi mes heures",
    "film.zero": "Pas encore noté",
    "film.latest": "Mon dernier visionnage",
    "film.empty": "Aucune entrée trouvée.",
    "film.ouch": "Temps perdu",
    "film.perfect": "Du grand cinéma",
    "film.average": "moyenne sur 5 étoiles",
    "film.taste": "Mes goûts sont douteux ?",
    "film.spoiler": "Contient des spoilers",
    "film.all": "Tout",
    "film.read": "Lire la critique",
    "film.close": "Fermer",
    "film.title": "j’ai regardé, maintenant vous allez devoir m’écouter mdr",
    "film.recent": "Récents",
    "film.best": "Mieux notés",
    "film.note": "notes de mon journal Letterboxd.",
    "nav.wall": "Livre d’or",
    "study.short": "Mes études en AWS, Azure et IA",
    "study.heading": "Mes études du moment",
    "study.title2": "Agents d’IA",
    "study.desc2": "J’étudie comment les agents d’intelligence artificielle peuvent aider à organiser les tâches et faciliter le développement logiciel.",
    "study.title1": "Azure · AI-200",
    "study.desc1": "Pour préparer l’examen AI-200, j’ai exploré les conteneurs sur AKS, la messagerie, Azure Functions et l’observabilité.",
    "study.title0": "Sécurité sur AWS",
    "study.desc0": "J’étudie la gestion des autorisations avec IAM, la détection des menaces avec GuardDuty et la gestion des clés avec KMS.",
    "sak.title": "Sák Fácil · Portail partenaires",
    "sak.kind": "Application web · Intermédiation bancaire",
    "sak.desc": "Portail pour l’activité des correspondants bancaires : propositions, clients, commissions, rapports, objectifs et formation des partenaires. Interface responsive et hébergement Locaweb, avec tests automatisés avant le déploiement.",
    "sak.preview": "Captures réelles de l’environnement de démonstration, avec données fictives.",
    "sak.open": "Ouvrir le portail partenaires Sák Fácil",
    "sak.case.context.label": "Contexte et activité",
    "sak.case.context.body": "Centraliser le travail d’un correspondant bancaire : suivi des propositions de rachat de dette et de crédit, organisation des clients et vendeurs, consultation de la production, des commissions et des objectifs. Le portail réunit aussi formations, supports marketing, calendrier et récompenses.",
    "sak.case.architecture.label": "Implémentation",
    "sak.case.architecture.body": "Frontend en HTML, CSS et JavaScript natif. En production, l’API utilise PHP 8.3 et MySQL chez Locaweb ; l’environnement local utilise Node.js et SQLite. Les deux implémentations conservent les mêmes règles de validation, permissions et calcul des commissions.",
    "sak.case.access.label": "Rôles et traçabilité",
    "sak.case.access.body": "Permissions par rôle : administrateur, opérations, responsable du correspondant bancaire et vendeur. Les ajustements manuels de commission enregistrent l’utilisateur, la date et le motif dans l’historique de la proposition. Le menu et les tableaux s’adaptent au mobile.",
    "sak.case.ci.label": "CI : tests pour réduire les régressions",
    "sak.case.ci.body": "La commande npm test lance un serveur Node avec une base temporaire et exécute des tests de bout en bout dans Chrome avec Playwright. GitHub Actions exécute les tests, génère le paquet PHP et vérifie la syntaxe avec php -l. La publication dépend de la réussite de ces contrôles : en cas d’échec, le déploiement n’est pas exécuté. Cela réduit le risque de publier des changements qui cassent les parcours existants.",
    "sak.case.verify.label": "Ce que montrent les aperçus",
    "sak.case.verify.body": "Les images montrent l’application réelle dans un environnement de démonstration, avec des noms, propositions et montants fictifs. Le portail publié nécessite un accès autorisé. La documentation et le code local ont servi à vérifier l’architecture et la configuration de la CI.",
    "gallery.sakfacil.0": "Tableau de bord · données fictives",
    "gallery.sakfacil.1": "Gestion des propositions · données fictives",
    "gallery.sakfacil.2": "Formation des partenaires · démonstration",
    "gallery.sakfacil.3": "Connexion au portail",

    "projects.codeHeading": "Code, API et études",
    "project.closeDetails": "Fermer les détails",
    "maintenance.arquivo7.title": "Mystère de l’UEG · Arquivo 7",
    "arquivo7.case.context.label": "Pour l’accueil des nouveaux étudiants",
    "arquivo7.case.context.body": "Une enquête fictive créée pour l’accueil des nouveaux étudiants de l’UEG à Itaberaí. Le joueur suit une histoire en sept dossiers, cherche des indices et progresse entre énigmes, lettres et archives.",
    "arquivo7.case.flow.label": "Expérience implémentée",
    "arquivo7.case.flow.body": "Entrée par pseudonyme, envoi des réponses, reprise de la progression, classement public et déblocage progressif de lettres et de documents. Des compteurs et des indices accompagnent l’enquête, avec un mini-lecteur musical.",
    "arquivo7.case.architecture.label": "Architecture",
    "arquivo7.case.architecture.body": "Pages statiques en HTML et CSS, avec des modules JavaScript distincts pour les énigmes, les lettres, les archives, la musique et les fonctions partagées. Hébergement sur Vercel, sans framework d’interface.",
    "arquivo7.case.data.label": "Validation et persistance",
    "arquivo7.case.data.body": "Le frontend appelle des fonctions RPC de Supabase pour valider les réponses, enregistrer la progression et gérer les délais et pénalités. Les migrations SQL versionnent la structure et les règles ; les fichiers privés contenant les réponses et les lettres restent hors de Git.",
    "arquivo7.case.verification.label": "Comment explorer",
    "arquivo7.case.verification.body": "Ouvrez le site pour découvrir sa présentation. Dans le dépôt, consultez desafios.js, comum.js, cartas.js et supabase/migrations. Le récit est fictif et ne représente ni des faits réels ni des organismes officiels de l’université.",

    "maintenance.arquivo7.preview": "Accueil d’Arquivo 7, avec une esthétique de terminal et la présentation de l’enquête fictive.",
    "maintenance.arquivo7.kind": "Jeu web · Enquête fictive",
    "maintenance.arquivo7.desc": "Jeu d’enquête numérique pour l’accueil des nouveaux étudiants de l’UEG à Itaberaí. Réunit sept énigmes, des lettres, des archives et un classement de progression, avec validation des réponses dans Supabase. Interface HTML, CSS et JavaScript, publiée sur Vercel.",
    "maintenance.sourcePreview": "Code source public · aperçu du code, pas d’une application",
    "maintenance.accounting-agent.title": "Accounting Agent",
    "maintenance.accounting-agent.kind": "Exercice guidé · I2A2 Brasil",
    "maintenance.accounting-agent.desc": "Prototype pédagogique en Python, basé sur le modèle du I2A2 Brasil. Outre le classement d’écritures fictives, il comprend la planification, les appels d’outils, la validation des écritures en partie double et des journaux JSONL. Les tests utilisent des réponses simulées ; l’exécution complète avec un LLM réel reste à effectuer.",
    "maintenance.desafio-dio-guardduty.title": "Investigation des alertes GuardDuty",
    "maintenance.desafio-dio-guardduty.kind": "Défi pédagogique · DIO",
    "maintenance.desafio-dio-guardduty.desc": "Prompt d’investigation pour un scénario fictif d’alerte SSH dans Amazon GuardDuty. Structure les hypothèses, les preuves, les mesures de confinement réversibles et les points à confirmer, avec des exercices sur table documentés. Il ne s’agit pas d’une intervention sur un incident réel.",

    "maintenance.blu.kind": "Tableau de bord web · Code public",
    "maintenance.blu.title": "Tableau de bord BLU",
    "maintenance.blu.desc": "Tableau de bord avec carte des propositions par État brésilien, filtres par statut et suivi des objectifs. Interface JavaScript et serveur Node.js avec stockage SQLite.",
    "lab.title": "Laboratoire de cybersécurité · DIO",
    "lab.desc":
      "Exercice guidé DIO en laboratoire local isolé : identification des services, tests d’authentification avec Medusa et énumération SMB sur une VM Metasploitable 2. Le rapport distingue les résultats confirmés des tests HTTP non concluants.",
    "lab.preview":
      "Capture réelle de la liste des partages SMB sous Kali Linux.",
    "lab.kind": "Exercice guidé · DIO",

    "gallery.appUEG.2": "Recherche par nom",
    "photos.ueg2":
      "Calculatrice universitaire réelle, exécutée depuis le code du dépôt.",

    "photos.grafnaLoki": "Code source réel du controller de l’API Java.",
    "photos.projeto_go_alura": "Code source réel des routes de l’API Go.",
    "photos.aulasUEG": "Code source réel d’un exercice de suite Tribonacci.",
    "photos.botIA":
      "Manifeste réel des dépendances de Bot IA ; ce n’est pas un aperçu de l’application.",
    "photos.metasDiarias":
      "Code source réel de la logique de progression ; démo publique indisponible.",

    "recent.whoiswho.caption":
      "Aperçu réel du mode local, sans profils ni votes.",
    "recent.whoiswho.preview":
      "Interface réelle Who’s Who en mode local, sans participants",
    "recent.whoiswho.kind": "React · TypeScript · Supabase",
    "recent.whoiswho.desc":
      "Fil de sondages sociaux avec profils, confirmation du vote, Top 3 et faits marquants, avec une vue compacte pour partager les résultats.",
    "recent.whoiswho.label0": "Besoin",
    "recent.whoiswho.body0":
      "Créer un espace de questions et de votes entre participants, avec des résultats lisibles.",
    "recent.whoiswho.label1": "Implémentation",
    "recent.whoiswho.body1":
      "Interface React et TypeScript avec Supabase pour les profils, photos, votes et mises à jour Realtime. Le schéma impose un vote par identité, interdit de voter pour soi et définit des politiques RLS.",
    "recent.whoiswho.label2": "Vérification",
    "recent.whoiswho.body2":
      "La vérification TypeScript, le build et 15 tests locaux ont réussi lors de cette révision. La capture utilise le mode local sans données de participants ; ce mode ne partage pas les votes entre appareils. Le README détaille la configuration Supabase et les limites de l’identité anonyme.",

    "recent.skills.react":
      "Sondages, composants et résultats avec Supabase Realtime.",

    "dioCyber.heading": "Bootcamp",
    "dioCyber.title": "Santander — Cybersécurité : de zéro à la pratique",
    "dioCyber.desc":
      "Bootcamp d’introduction à la protection des systèmes et des données, à l’identification des vulnérabilités et à la réponse aux incidents. Le parcours aborde les bases de l’IA, Linux, Kali Linux, Medusa et Python.",
    "dioCyber.hours": "DIO · Santander · 37 heures",
    "dioCyber.started": "Commencé le 19/10/2026",

    "gallery.title": "Images du projet",
    "gallery.role": "carrousel",
    "gallery.previous": "Image précédente",
    "gallery.next": "Image suivante",
    "gallery.show": "Voir l’image",
    "gallery.appUEG.0": "Collègues par année d’entrée",
    "gallery.appUEG.1": "Profil utilisateur",
    "gallery.soumaisblu-cadastro.0": "Présentation du partenariat",
    "gallery.soumaisblu-cadastro.1": "Formulaire partenaires",
    "gallery.lpTim.0": "Page des offres",
    "gallery.lpTim.1": "Détails d’une offre",
    "gallery.portalUEG.0": "Liste des projets universitaires",
    "gallery.portalUEG.1": "Page d’un projet de recherche",
    "gallery.brillare2.0": "Catalogue de produits",
    "gallery.brillare2.1": "Filtre des bagues",
    "lpBlu.case.problem":
      "Guider les entreprises et les professionnels intéressés vers l’inscription et expliquer les prochaines étapes du partenariat.",
    "lpBlu.case.implementation":
      "Interface HTML, CSS et JavaScript avec présentation du partenariat, formulaire regroupant identité, contacts, profil et observations, préférences de cookies et liens vers les politiques.",
    "lpBlu.case.verification":
      "Explorez la page et les champs du formulaire. L’envoi fait partie du parcours commercial ; aucune donnée ne doit être envoyée pour découvrir l’interface.",
    "lpBlu.case.visit": "Explorer le site publié",

    "lpBlu.open": "Ouvrir LP SOU + BLU",
    "lpBlu.preview": "Page d’inscription des partenaires SOU + BLU",
    "lpBlu.kind": "Landing page · Site en ligne",
    "lpBlu.desc":
      "Page d’inscription des partenaires SOU + BLU, avec présentation du partenariat, formulaire organisé par groupes d’informations et préférences de cookies.",
    "lpBlu.form": "Formulaire partenaires",
    "lpBlu.responsive": "Design responsive",

    "hero.photoHint": "un petit clic ici :)",
    "oikawa.show": "Afficher Oikawa",
    "oikawa.more": "Masquer les photos d’Oikawa",
    "oikawa.gallery": "Photos d’Oikawa",
    "oikawa.close": "Fermer les photos",
    "oikawa.source": "Illustration supplémentaire · Haikyu!! Touch the Dream",
    "route.label": "Explorer les projets par domaine",
    "route.interface": "Interface",
    "route.data": "Données et API",
    "route.observation": "Observabilité",
    "about.p1":
      "Je suis <strong>Plínio Peixoto dos Santos</strong>, d’Itaberaí, dans l’État de Goiás. J’ai commencé à programmer à 17 ans. À l’UEG, j’ai créé Arquivo 7, un jeu d’enquête pour accueillir les nouveaux étudiants.",
    "education.software.desc":
      "Cursus en cours à UniCesumar, actuellement au 6e semestre.",
    "education.internet.desc":
      "Cursus technologique en cours à l’UEG, actuellement au 2e semestre.",
    "summary.focusLabel": "En cours d’étude",
    "exp2.desc":
      "Émission de factures, utilisation de SAP, suivi des chargements et soutien aux opérations de facturation et de logistique.",
    "hero.ctaProjects": "Voir les projets",
    "courses.title": "Formation",
    "c8.title": "Cours Alura · recueil de justificatifs",
    "skills.heading": "Technologies dans les projets",
    "skills.note":
      "Applications vérifiables dans le code. Les cours et sujets étudiés figurent dans la formation.",
    "skills.tech.0": "HTML, CSS et JavaScript",
    "skills.use.0": "Interfaces des classes, tâches et ressources.",
    "skills.tech.1": "Java et Spring Boot",
    "skills.use.1":
      "API de cours organisée en controller, service et repository.",
    "skills.tech.2": "Logs et métriques",
    "skills.use.2":
      "Logback avec sortie JSON et Loki ; intégration des métriques Prometheus.",
    "skills.tech.3": "PHP et MySQL",
    "skills.use.3":
      "API avec PDO, sessions, droits par entreprise et protection CSRF.",
    "skills.tech.4": "Données et authentification",
    "skills.use.4":
      "Supabase pour l’authentification, la persistance et les politiques RLS du schéma.",
    "skills.tech.5": "Import de contacts",
    "skills.use.5":
      "Lecture CSV/XLSX, normalisation des téléphones et dédoublonnage.",
    "exp3.role": "Développeur Full Stack Junior",
    "case.appUEG.0.label": "Besoin",
    "case.appUEG.0.body":
      "Centraliser les annonces, tâches et ressources des classes de l’UEG.",
    "case.appUEG.1.label": "Périmètre implémenté",
    "case.appUEG.1.body":
      "Classes, fil, tâches avec suivi individuel et bibliothèque par matière, avec authentification Supabase.",
    "case.appUEG.2.label": "Choix technique",
    "case.appUEG.2.body":
      "Frontend statique sans build ; le schéma SQL définit les politiques RLS d’accès aux données, en complément des contrôles de l’interface.",
    "case.appUEG.3.label": "Vérification",
    "case.appUEG.3.body":
      "Ouvrez le projet pour accéder à la connexion. Consultez tarefas.html, js/tarefas.js et schema.sql pour examiner les écrans, la persistance et les règles déclarées.",
    "case.appUEG.4.label": "Limites",
    "case.appUEG.4.body":
      "Les écrans internes nécessitent une authentification. Consultez le dépôt pour découvrir les parcours et l’implémentation des règles d’accès.",
    "preview.caption.appUEG":
      "Captures réelles de l’espace connecté : collègues, recherche et profil.",
    "case.grafnaLoki.0.label": "Besoin",
    "case.grafnaLoki.0.body":
      "Analyser le comportement d’une API de cours à travers les logs et les métriques.",
    "case.grafnaLoki.1.label": "Périmètre implémenté",
    "case.grafnaLoki.1.body":
      "Projet d’étude Spring Boot avec couches controller/service/repository, gestion des erreurs et dépendances Actuator et Prometheus.",
    "case.grafnaLoki.2.label": "Choix technique",
    "case.grafnaLoki.2.body":
      "Logback sépare la sortie JSON console de l’envoi vers Loki, avec des labels d’application, d’hôte et de niveau.",
    "case.grafnaLoki.3.label": "Vérification",
    "case.grafnaLoki.3.body":
      "Consultez pom.xml, src/main/resources/logback.xml et CursoController.java. Le test existant vérifie le chargement du contexte.",
    "case.grafnaLoki.4.label": "Limites",
    "case.grafnaLoki.4.body":
      "Projet d’étude sans démonstration publique. PostgreSQL et Loki nécessitent un environnement configuré ; le test de contexte ne couvre pas tous les endpoints.",
    "preview.caption.grafnaLoki":
      "Preuve disponible : code des logs et métriques",
    "case.lpPulse.0.label": "Besoin",
    "case.lpPulse.0.body":
      "Réunir accès client, contacts, demandes et campagnes SMS par entreprise.",
    "case.lpPulse.1.label": "Périmètre implémenté",
    "case.lpPulse.1.body":
      "Page de présentation, espace client et administration ; API PHP/MySQL, import CSV/XLSX et intégration SMS avec la passerelle chipeira.",
    "case.lpPulse.2.label": "Choix technique",
    "case.lpPulse.2.body":
      "L’API déduit l’entreprise de la session et conserve la clé d’intégration côté serveur. Les mutations authentifiées exigent un jeton CSRF.",
    "case.lpPulse.3.label": "Vérification",
    "case.lpPulse.3.body":
      "Consultez backend/src/PanelApi.php, backend/src/SmsBilling.php et backend/tests. Le test d’import couvre la normalisation, les doublons et les fichiers CSV/XLSX.",
    "case.lpPulse.4.label": "Limites",
    "case.lpPulse.4.body":
      "L’exécution complète nécessite PHP et MySQL configurés. Les intégrations SMS et paiements dépendent de leur configuration et des prestataires concernés.",
    "preview.caption.lpPulse":
      "Aperçu de la page de présentation · espace client documenté dans le code",
    "p7.desc":
      "Mural universitaire UEG avec annonces, activités, emplois du temps et annuaire des collègues. Recherche par nom, regroupement par année d’entrée et accès aux profils.",
    "update.8":
      "Page de présentation et espace client avec API PHP/MySQL pour les clients, contacts et campagnes SMS. Import CSV/XLSX et administration inclus.",
    "credential.topics": "Explorer les sujets de ce recueil",
    "education.selected": "Cours sélectionnés · Java, backend et fondamentaux",
    "education.note":
      "Justificatifs de cours, distincts de l’expérience pratique. Les sujets DIO appartiennent au même recueil de 31 certificats.",
    "education.full": "Voir la formation complète",
    "education.complementary": "Formation complémentaire",
    "guestbook.disclosure": "Livre d’or · voir et laisser des commentaires",
    "guestbook.subtitle": "Espace d’avis personnels sur le portfolio.",
    "a11y.menuOpen": "Ouvrir le menu",
    "a11y.menuClose": "Fermer le menu",
    "form.tooLong": "Limitez le nom à 80 caractères et le commentaire à 1 200.",
    "credential.open": "Voir les justificatifs",
    "audit.badge.pulse": "Application web · Tableau de bord et API",
    "audit.pulse.0.label": "Besoin",
    "audit.pulse.0.body":
      "Réunir accès client, contacts, demandes et campagnes SMS dans un tableau de bord relié aux données de chaque entreprise.",
    "audit.pulse.1.label": "Implémentation",
    "audit.pulse.1.body":
      "Frontend HTML, CSS et JavaScript ; API PHP avec PDO et MySQL, sessions, droits par entreprise et protection CSRF. Import CSV/XLSX et intégration SMS avec la passerelle chipeira.",
    "audit.pulse.2.label": "Vérification",
    "audit.pulse.2.body":
      "Consultez backend/src/PanelApi.php, backend/src/SmsBilling.php et backend/tests. L’exécution complète exige PHP et une base configurée ; les paiements réels dépendent d’un prestataire.",
    "audit.work3": "Maintenance et ajustements d’interfaces.",
    "audit.work2": "Création de pages web pour l’entreprise.",
    "audit.work1": "Refactorisation et documentation du code.",
    "audit.comments": "Commentaires des visiteurs",
    "audit.experience":
      "Périmètre : maintenance d’interfaces, refactorisation, documentation et pages web pour l’entreprise.",
    "audit.personal":
      "Au-delà du code : centres d’intérêt et réseaux personnels",
    "audit.credentialProof":
      "Justificatif non encore publié dans ce portfolio.",
    "audit.credentialDone": "Certification obtenue",
    "audit.otherProjects": "Explorer les 17 autres projets",
    "audit.open.metasDiarias": "Ouvrir Metas",
    "audit.preview.metasDiarias": "Aperçu de l’interface de Metas",
    "audit.open.botIA": "Ouvrir Bot IA",
    "audit.preview.botIA": "Aperçu de l’interface de Bot IA",
    "audit.open.aulasUEG": "Ouvrir Aulas da UEG",
    "audit.preview.aulasUEG": "Aperçu de l’interface de Aulas da UEG",
    "audit.java.2.body":
      "Consultez pom.xml, logback.xml et CursoController.java. Un test de contexte existe, sans constituer une suite complète de tests de l’API.",
    "audit.java.2.label": "Vérification",
    "audit.java.1.body":
      "Spring Boot organisé en controller, service et repository, avec Logback/Loki, Actuator et métriques Prometheus.",
    "audit.java.1.label": "Implémentation",
    "audit.java.0.body":
      "Étudier le comportement d’une API de cours au-delà des réponses HTTP.",
    "audit.java.0.label": "Besoin",
    "audit.badge.java": "Étude backend",
    "audit.open.grafnaLoki": "Ouvrir Observabilidade com Java",
    "audit.preview.grafnaLoki":
      "Aperçu de l’interface de Observabilidade com Java",
    "audit.go.2.body":
      "main_test.go contient des tests de handlers avec httptest et testify. go.yml configure PostgreSQL et lance les tests dans GitHub Actions ; consultez les résultats dans le dépôt.",
    "audit.go.2.label": "Vérification",
    "audit.go.1.body":
      "Gin organise les routes HTTP et GORM relie les modèles à PostgreSQL, avec consultation, modification et suppression.",
    "audit.go.1.label": "Implémentation",
    "audit.go.0.body":
      "Pratiquer une API de gestion d’étudiants avec persistance et tests de routes.",
    "audit.go.0.label": "Besoin",
    "audit.badge.go": "Étude guidée · Alura",
    "audit.open.projeto_go_alura": "Ouvrir API de alunos em Go",
    "audit.preview.projeto_go_alura":
      "Aperçu de l’interface de API de alunos em Go",
    "audit.open.ueg2": "Ouvrir Práticas de programação UEG",
    "audit.preview.ueg2":
      "Aperçu de l’interface de Práticas de programação UEG",
    "audit.codeEvidence": "Examiner le code et la documentation",
    "audit.mural.2.body":
      "La démo commence par la connexion. Le README, schema.sql et js/tarefas.js documentent les parcours et l’implémentation.",
    "audit.mural.2.label": "Vérification",
    "audit.mural.1.body":
      "HTML, CSS et JavaScript avec Supabase : authentification, classes, activités, ressources et politiques d’accès en base.",
    "audit.mural.1.label": "Implémentation",
    "audit.mural.0.body":
      "Centraliser les annonces, activités et ressources des classes.",
    "audit.mural.0.label": "Besoin",
    "audit.case": "Comprendre l’implémentation",
    "audit.badge.mural": "Application universitaire",
    "audit.open.appUEG": "Ouvrir Mural UEG",
    "audit.preview.appUEG":
      "Mural UEG : page des collègues dans la version actuelle.",
    "audit.open.landingPageBlu": "Ouvrir Site Blu",
    "audit.preview.landingPageBlu": "Aperçu de l’interface de Site Blu",
    "audit.open.jogo.numero.secreto": "Ouvrir Jogo Do Número Secreto",
    "audit.preview.jogo.numero.secreto":
      "Aperçu de l’interface de Jogo Do Número Secreto",
    "audit.open.brillare2": "Ouvrir Brillare Jóias",
    "audit.preview.brillare2": "Aperçu de l’interface de Brillare Jóias",
    "audit.open.portalUEG": "Ouvrir Portal UEG",
    "audit.preview.portalUEG": "Aperçu de l’interface de Portal UEG",
    "audit.open.lpTim": "Ouvrir TIM Ultrafibra",
    "audit.preview.lpTim": "Aperçu de l’interface de TIM Ultrafibra",
    "audit.open.lpPulse": "Ouvrir Pulse",
    "audit.preview.lpPulse": "Aperçu de l’interface de Pulse",
    "audit.avatar": "Avatar de Plínio Peixoto",
    "design.skip": "Aller au contenu",
    "design.live": "Voir le projet",
    "design.unavailable": "Démo publique indisponible · Code disponible",
    "design.repositoryPreview": "Projet d’étude · Explorez le code",
    "design.more": "Lire la suite",
    "design.less": "Réduire",
    "form.loading": "Chargement des commentaires…",
    "form.loadError": "Les commentaires sont temporairement indisponibles.",
    "form.sending": "Envoi…",
    "form.sent": "Commentaire envoyé. Merci !",
    "form.sendError":
      "Impossible d’envoyer le commentaire. Veuillez réessayer.",
    "certificate.previewOpen": "Ouvrir le certificat complet",
    "certificate.previewAlt": "Aperçu du certificat",
    "education.status": "En cours",
    "education.internet.institution": "Université de l’État de Goiás · UEG",
    "education.software.period": "6e semestre",
    "education.internet.period": "2e semestre",
    "update.2":
      "Projets sélectionnés avec contexte, choix techniques et liens vers une démonstration ou le code. D’autres travaux sont disponibles après cette sélection.",
    "update.5": "Exercices de programmation UEG",
    "update.6": "API de gestion d’étudiants en Go",
    "update.7": "Observabilité avec Java",
    "update.9":
      "Page de présentation d’offres Internet, avec onglets pour particuliers et entreprises, détails des offres dans des fenêtres modales et parcours de souscription.",
    "update.10":
      "Exercices universitaires en JavaScript : calculatrice, IMC, classes et UML, files, piles, palindromes et nombres capicuas. Les révisions récentes comprennent une assistance IA, indiquée dans les commits.",
    "update.11":
      "Projet d’étude Alura : API en Go avec Gin, persistance via GORM et PostgreSQL, tests et workflow GitHub Actions.",
    "update.12":
      "Projet d’étude d’une API de cours avec Spring Boot, logs structurés pour Loki et métriques avec Actuator et Prometheus.",
    "update.13": "Programmation orientée objet",
    "update.14": "Certificats DIO",
    "update.15":
      "31 certificats de cours, modules, projets et mentorat suivis en 2024 et 2025, regroupés dans un seul PDF.",
    "update.16": "DIO • 31 certificats",
    "update.19": "Java : bases et langage",
    "update.20":
      "Syntaxe, conditions et boucles, environnement de développement et gestion des exceptions.",
    "update.21": "Java : programmation orientée objet et UML",
    "update.22":
      "Abstraction, principes de la programmation orientée objet, Collections, Stream API et modélisation d’un iPhone avec UML.",
    "update.23": "Bases de données : SQL et NoSQL",
    "update.24":
      "Introduction aux bases relationnelles et non relationnelles et module Premiers pas en SQL et NoSQL.",
    "update.25": "Git, GitHub et développement logiciel",
    "update.26":
      "Gestion de versions, contribution à un projet open source et principes du développement logiciel.",
    "update.27": "Logique et défis de programmation",
    "update.28":
      "Défis de code, simulation d’un compte bancaire, validation d’un processus de recrutement et abstraction du domaine bancaire.",
    "update.29": "Carrière et organisation des études",
    "update.30":
      "Parcours d’étude avec Notion, création de portfolio, intégration et introduction aux bootcamps DIO.",
    "update.repository": "Voir le dépôt",
    "page.title": "Plínio Peixoto | Développeur Full Stack Junior",
    "form.fillAll": "Veuillez remplir tous les champs.",
    "a11y.menu": "Ouvrir le menu",
    "a11y.language": "Choisir la langue",
    "a11y.theme": "Changer de thème",
    "nav.home": "Accueil",
    "nav.about": "À propos",
    "nav.experience": "Expérience",
    "nav.projects": "Projets",
    "nav.courses": "Formations",
    "nav.socials": "Contact",
    "nav.guestbook": "Commentaires",
    "hero.greeting": "Itaberaí · Goiás, Brésil",
    "hero.role": "Développeur Full Stack Junior",
    "hero.tagline":
      "Chez Blu Promotora, je développe des interfaces web. Pour Sák Fácil, j’ai relié le portail des partenaires à une API en PHP et MySQL pour suivre les propositions et les commissions.",
    "hero.ctaCv": "Voir mon CV",
    "hero.photoAlt": "Portrait de Plínio Peixoto",
    "about.title": "À propos de moi",
    "about.p2":
      "J’étudie le <strong>génie logiciel</strong> à UniCesumar et les <strong>systèmes pour Internet</strong> à l’UEG. Dans un projet Java et Spring Boot, j’utilise Loki et Prometheus pour analyser le comportement d’une API.",
    "about.p3":
      "J’étudie la sécurité sur AWS, les services Azure et les agents d’IA. J’apprends aussi le français.",
    "summary.title": "Résumé",
    "summary.status": "Ouvert aux propositions",
    "summary.roleLabel": "Poste",
    "summary.roleValue": "Développeur Full Stack Junior",
    "summary.eduLabel": "Formation",
    "summary.edu1": "Génie logiciel",
    "summary.edu2": "Systèmes pour Internet",
    "summary.locLabel": "Localisation",
    "summary.locValue": "Goiás, Brésil",
    "summary.tagCloud": "Cloud Computing",
    "experience.title": "Mon parcours",
    "exp1.title": "Jeune apprenti",
    "exp1.desc":
      "Premier contact avec le monde du travail, en développant l'organisation, l'accueil du public et les tâches administratives.",
    "exp2.role": "Assistant administratif | Facturation",
    "exp3.period": "2026 - Aujourd'hui",
    "exp3.desc":
      "Développement et maintenance d’interfaces pour Blu Promotora.",
    "projects.title": "Projets",
    "tech.htmlCssJs": "HTML, CSS et JavaScript",
    "tech.githubPages": "Hébergement sur GitHub Pages",
    "tech.vercel": "Hébergement sur Vercel",
    "p1.desc":
      "Portail universitaire de projets de recherche et d’extension de l’UEG, avec filtres par catégorie et accès aux documents. Réalisé dans le cadre du programme d’algorithmique et de logique de programmation.",
    "p2.title": "Cours de l'UEG",
    "p2.desc":
      "Exercices universitaires JavaScript sur les variables, fonctions, opérateurs, tableaux et la logique de programmation.",
    "p2.tech2": "Variables, fonctions, opérateurs, tableaux",
    "p2.tech3": "Logique de programmation, pensée computationnelle.",
    "p3.desc":
      "Catalogue de bijoux avec filtres par catégorie et sélection de produits. Réalisé pour une vendeuse avec HTML, CSS et JavaScript et hébergé sur Vercel.",
    "p3.tech2": "Filtres et événements",
    "p4.desc":
      "Projet développé lors du programme d'extension en Algorithmique et Logique de Programmation. L'application permet à l'utilisateur d'envoyer un fichier PDF et de poser des questions sur son contenu. Les réponses sont générées par un modèle d'IA via une API REST, en tenant compte uniquement des informations présentes dans le document envoyé.",
    "p4.tech2": "API REST et JSON",
    "p4.tech3": "Intégration avec l'IA",
    "p5.title": "Jeu du Nombre Secret",
    "p5.desc":
      "Le Jeu du Nombre Secret est un projet réalisé pendant le cours de JavaScript d'Alura : le système génère un nombre aléatoire et le joueur essaie de le deviner. À chaque tentative, le jeu indique si le nombre est plus grand ou plus petit, jusqu'à trouver la bonne réponse. Il utilise des fonctions, des listes, des comparaisons et des événements, et propose un système de narration pour l'accessibilité des personnes en situation de handicap.",
    "p5.tech2": "Événements",
    "p6.desc":
      "Projet développé pour Blu Promotora, comprenant la refactorisation et la documentation du code, la création de pages pour l'entreprise et des ajustements sur des écrans spécifiques.",
    "p6.tech2": "Refactorisation et documentation",
    "p8.title": "Objectifs",
    "p8.desc":
      "Application de suivi d’objectifs quotidiens en TypeScript et React, développée avec l’aide de l’IA. Le code est accessible ; la démo nécessite une authentification.",
    "p8.tech2": "Développé avec l'IA",
    "p8.tech3": "Suivi d'objectifs quotidiens",
    "filter.all": "Tous",
    "filter.school": "Études",
    "filter.certificates": "Certifications",
    "filter.courses": "Cours",
    "course.cta": "Voir le justificatif",
    "c1.title": "Génie logiciel",
    "c1.desc": "UniCesumar - 6e semestre",
    "c1.tag": "Licence",
    "c2.title": "Systèmes pour Internet",
    "c2.desc": "Université d'État de Goiás - UEG | 2e semestre",
    "c2.tag": "Diplôme technologique",
    "c3.desc": "Certification AWS axée sur les fondamentaux du cloud computing",
    "c4.desc": "Certification financière délivrée par l'ANBIMA",
    "c5.title": "Fondamentaux du Cloud Computing",
    "c5.desc":
      "Connaissances en cloud, abordant les concepts et les fondamentaux du cloud computing.",
    "c5.tag": "FIAP • 80 heures",
    "c6.title": "Immersion Digitale - Parcours d'approfondissement : DevOps",
    "c6.desc":
      "Pratiques DevOps incluant Linux, l'automatisation, Git, CI/CD, Docker, Kubernetes, la supervision et l'infrastructure cloud.",
    "c6.tag": "Alura • 126 heures",
    "c7.desc":
      "DevOps, Linux, réseaux informatiques, SLF4J, Docker, Kubernetes et API REST.",
    "c7.tag": "Alura • 69 heures",
    "c8.desc":
      "Ensemble de cours suivis sur la plateforme Alura, couvrant des formations en DevOps, Linux, Git, Docker, Kubernetes, CI/CD, GitHub Actions et Observabilité.",
    "c8.tag": "Alura • 200 heures",
    "c9.title": "Bootcamp backend · Ada Tech",
    "c9.desc":
      "Bootcamp de développement Back-end axé sur Java et Spring Boot, proposé par Adatech.",
    "c9.tag": "Adatech • 19 heures",
    "c10.title": "Anglais britannique",
    "c10.desc":
      "Formation en anglais britannique axée sur la communication, la lecture, l'écriture et la compréhension en milieu professionnel.",
    "c10.tag": "British Council • 216 heures",
    "c11.title": "AWS Lambda Foundations (Portugais)",
    "c11.desc":
      "Cours sur les fondamentaux d'AWS Lambda, couvrant l'informatique serverless, la création et la configuration de fonctions et l'intégration avec d'autres services AWS.",
    "c12.desc":
      "Introduction à la plateforme Claude, abordant les bases de l'utilisation des modèles d'IA et les bonnes pratiques d'intégration dans les applications.",
    "c13.title": "Nano Course : Génie logiciel",
    "c13.desc":
      "Cours rapide sur les fondamentaux et les pratiques du génie logiciel.",
    "c13.tag": "FIAP • 100 heures",
    "c14.title": "Sensibilisation à la sécurité numérique",
    "c14.desc":
      "Cours d'introduction aux concepts et aux bonnes pratiques de la sécurité numérique.",
    "socials.title": "On reste en contact ?",
    "socials.subtitle":
      "Découvrez mon code, mon parcours ou contactez-moi pour discuter d’opportunités.",
    "socials.github": "Projets et dépôts",
    "socials.linkedin": "Connectons-nous !",
    "socials.spotify": "Ma playlist préférée pour coder",
    "socials.letterboxd": "Je juge tout ce que je regarde !",
    "socials.email": "Contactez-moi",
    "socials.whatsapp": "Discutons",
    "socials.discord": "On se fait un appel ?",
    "socials.valorant": "Découvrez le meilleur Platine de Valorant",
    "guestbook.title": "Commentaires",
    "guestbook.name": "Votre nom",
    "guestbook.message": "Écrivez un commentaire",
    "guestbook.send": "Envoyer le commentaire",
    "footer.text": "Développé par Plínio Peixoto © 2026",
    "dioCyber.status": "Terminé",
    "dioCyber.certificates": "Explorer les 31 certificats du parcours",
    "certificate.catalog": "Voir le catalogue des certificats",
    "dioCyber.search": "Rechercher par sujet",
    "dioCyber.example": "Ex. : Linux, Python, pentest",
    "dioCyber.results": "Certificats trouvés",
    "dioCyber.empty": "Aucun certificat trouvé.",
    "dioCyber.mainCertificate": "Voir le certificat de fin",
    "dioCyber.groupSecurity": "Sécurité et tests d’intrusion · 14",
    "dioCyber.groupLinux": "Bases, réseaux et Linux · 10",
    "dioCyber.groupAI": "IA et agents · 7",
  },
};

// Atributos traduzíveis: [atributo data-*, atributo real do elemento]

const atributos = [
  ["data-i18n-placeholder", "placeholder"],
  ["data-i18n-aria", "aria-label"],
  ["data-i18n-alt", "alt"],
];

let idiomaAtual = "pt";

// Guarda os textos originais (português) direto do HTML
function capturarPortugues() {
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const chave = el.dataset.i18n;
    if (!(chave in textos.pt)) {
      textos.pt[chave] = el.innerHTML.trim();
    }
  });

  atributos.forEach(([dataAttr, attr]) => {
    document.querySelectorAll(`[${dataAttr}]`).forEach((el) => {
      const chave = el.getAttribute(dataAttr);
      if (!(chave in textos.pt)) {
        textos.pt[chave] = el.getAttribute(attr) || "";
      }
    });
  });
}

export function t(chave) {
  const valor = textos[idiomaAtual]?.[chave] ?? textos.pt[chave] ?? chave;
  // Devolve uma cópia das listas para ninguém alterar o dicionário
  return Array.isArray(valor) ? [...valor] : valor;
}

function atualizarTextos() {
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.innerHTML = t(el.dataset.i18n);
  });

  atributos.forEach(([dataAttr, attr]) => {
    document.querySelectorAll(`[${dataAttr}]`).forEach((el) => {
      el.setAttribute(attr, t(el.getAttribute(dataAttr)));
    });
  });

  document.title = t("page.title");
  document.documentElement.lang = idiomaAtual === "fr" ? "fr" : "pt-BR";

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    const ativo = btn.dataset.lang === idiomaAtual;
    btn.classList.toggle("active", ativo);
    btn.setAttribute("aria-pressed", ativo);
  });
}

function setIdioma(idioma, animar = true) {
  if (!textos[idioma] || idioma === idiomaAtual) return;

  idiomaAtual = idioma;

  try {
    localStorage.setItem(STORAGE_KEY, idioma);
  } catch (e) {
    // Navegador sem acesso ao localStorage: apenas não salva a preferência
  }

  const aplicar = () => {
    atualizarTextos();
    document.dispatchEvent(
      new CustomEvent("i18n:change", { detail: { idioma } }),
    );
  };

  const reduzirMovimento = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  if (!animar || reduzirMovimento) {
    aplicar();
    return;
  }

  // Pequeno fade para a troca não ser brusca
  document.body.classList.add("lang-switching");

  setTimeout(() => {
    aplicar();
    document.body.classList.remove("lang-switching");
  }, 200);
}

export function initI18n() {
  capturarPortugues();

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => setIdioma(btn.dataset.lang));
  });

  let salvo = "pt";
  try {
    salvo = localStorage.getItem(STORAGE_KEY) || "pt";
  } catch (e) {
    salvo = "pt";
  }

  // Aplica sem animação para o gráfico já nascer no idioma salvo
  setIdioma(salvo, false);
}
