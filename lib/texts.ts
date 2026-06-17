export type Difficulty = "facil" | "medio" | "dificil"

export interface DifficultyConfig {
  id: Difficulty
  label: string
  description: string
  maxErrors: number
  texts: string[]
}

export const DIFFICULTIES: Record<Difficulty, DifficultyConfig> = {
  facil: {
    id: "facil",
    label: "Fácil",
    description: "15 textos curtos · até 10 erros",
    maxErrors: 10,
    texts: [
      "O computador é uma ferramenta que ajuda muito no aprendizado de todos os alunos.",
      "Eu gosto de estudar informática porque aprendo coisas novas todos os dias na escola.",
      "O mouse move o cursor na tela e o teclado serve para escrever as palavras.",
      "Salvar o arquivo é muito importante para não perder o trabalho que você fez.",
      "A tecnologia faz parte do nosso dia e está presente em quase tudo ao nosso redor.",
      "Antes de começar a digitar, sente com a postura correta e mantenha as costas retas.",
      "Cada dedo tem a sua tecla certa, e treinar isso melhora bastante a sua digitação.",
      "Ligar e desligar o computador da forma correta evita problemas no futuro.",
      "A pasta de documentos guarda os seus arquivos de forma organizada e segura.",
      "Usar a internet com cuidado é uma forma de se proteger de muitos perigos.",
      "O teclado tem letras, números e símbolos que usamos para escrever todos os dias.",
      "Praticar um pouco por dia faz a sua digitação ficar cada vez mais rápida e fácil.",
      "A tela mostra tudo o que o computador está fazendo enquanto você trabalha nele.",
      "Pedir ajuda ao professor quando temos dúvida é sempre uma boa ideia na escola.",
      "Aprender a usar o computador abre muitas portas para o seu futuro profissional.",
    ],
  },
  medio: {
    id: "medio",
    label: "Médio",
    description: "15 textos médios · até 10 erros",
    maxErrors: 10,
    texts: [
      "A internet conecta pessoas ao redor do mundo inteiro e permite trocar ideias, fotos e mensagens em apenas poucos segundos.",
      "Aprender informática abre novas oportunidades de trabalho, facilita os estudos do aluno e ajuda no dia a dia de qualquer pessoa.",
      "O teclado é uma ferramenta essencial, e usar todos os dedos da maneira correta torna a sua digitação muito mais rápida e precisa.",
      "Praticar todos os dias melhora bastante a sua velocidade e também a precisão de cada palavra que você digita na tela do computador.",
      "Um bom navegador facilita a pesquisa na internet, desde que você saiba escolher boas fontes e desconfiar de informações duvidosas.",
      "Organizar os arquivos em pastas bem nomeadas economiza muito tempo quando você precisa encontrá-los novamente em outro momento.",
      "A digitação correta evita muitos erros no trabalho, transmite mais profissionalismo aos colegas e demonstra cuidado com cada detalhe.",
      "O sistema operacional gerencia todos os programas, a memória e os dispositivos do computador para que tudo funcione em harmonia.",
      "Fazer backup com frequência protege os seus documentos importantes contra perdas inesperadas causadas por falhas ou vírus.",
      "A escola usa computadores para ensinar tecnologia, programação e pesquisa de uma forma divertida, prática e cheia de descobertas.",
      "Manter a senha em segredo e nunca compartilhá-la com estranhos é uma das regras mais básicas de segurança no mundo digital.",
      "Quando o computador fica lento, fechar os programas que não estamos usando costuma ajudar a melhorar bastante o desempenho.",
      "Ler com atenção antes de clicar em qualquer botão evita erros e ajuda você a entender melhor o que está acontecendo na tela.",
      "Aprender a usar planilhas e editores de texto prepara o aluno para muitas tarefas comuns no ambiente de trabalho moderno.",
      "A curiosidade e a vontade de aprender são as melhores ferramentas de quem deseja dominar a informática e crescer na vida.",
    ],
  },
  dificil: {
    id: "dificil",
    label: "Difícil",
    description: "10 textos longos · até 10 erros",
    maxErrors: 10,
    texts: [
      "A informática transformou profundamente a maneira como as pessoas trabalham, estudam e se comunicam, criando possibilidades que antes pareciam completamente impossíveis de imaginar e abrindo caminho para um futuro repleto de novas descobertas tecnológicas.",
      "Dominar a digitação com precisão e velocidade é uma habilidade extremamente valiosa para qualquer profissional moderno que deseja se destacar em um mercado cada vez mais competitivo, exigente e movido pela rapidez na troca constante de informações.",
      "A internet permite que estudantes acessem bibliotecas, cursos completos e materiais educativos de qualquer lugar do mundo, derrubando barreiras geográficas, ampliando o conhecimento de todos e tornando o aprendizado mais acessível, democrático e contínuo.",
      "Manter os programas sempre atualizados e realizar cópias de segurança periódicas ajuda a proteger os dados importantes contra falhas inesperadas, vírus perigosos e perdas irreparáveis de informação que poderiam comprometer meses inteiros de trabalho dedicado.",
      "O uso responsável da tecnologia exige atenção constante, organização cuidadosa e respeito rigoroso às regras de segurança da informação, especialmente quando lidamos com dados pessoais e confidenciais que precisam ser protegidos contra acessos indevidos.",
      "Aprender a utilizar planilhas eletrônicas, editores de texto avançados e navegadores eficientes prepara o aluno de maneira sólida para os desafios reais do mercado de trabalho atual, no qual a fluência digital se tornou um requisito praticamente obrigatório.",
      "A inteligência artificial e a automação estão redefinindo diversas profissões, exigindo que os trabalhadores desenvolvam novas competências digitais e mantenham uma postura de aprendizado contínuo ao longo da vida para acompanhar as constantes transformações.",
      "Proteger as suas senhas, evitar links suspeitos e desconfiar de mensagens estranhas são atitudes simples, porém fundamentais, para garantir a sua segurança no ambiente digital cada vez mais conectado, dinâmico e repleto de ameaças que evoluem todos os dias.",
      "A programação ensina o raciocínio lógico, a paciência e a capacidade de resolver problemas complexos passo a passo, dividindo grandes desafios em pequenas tarefas mais fáceis de compreender e executar, o que desenvolve uma mente organizada e criativa.",
      "Quando você organiza bem o seu tempo, mantém os arquivos em ordem e revisa cuidadosamente cada tarefa antes de entregá-la, o resultado final do seu trabalho tende a ser muito mais confiável, profissional e admirado por todos aqueles que dependem dele.",
    ],
  },
}

export function shuffle<T>(array: T[]): T[] {
  const copy = [...array]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}
