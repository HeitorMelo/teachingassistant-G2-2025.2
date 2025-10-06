Feature: Grade report
  As a professor com múltiplas turmas matriculadas
  I want to visualizar um relatório de desempenho da turma
  So that eu possa acompanhar os percentuais de alunos que passaram por média, que irão para a final e que foram reprovados por nota


Cenário 1: Visualizar taxa de reprovação da turma
  Given que estou logado como professor com usuário "prof" e senha "1234"
  And estou na página da "Turma A", que possui 10 alunos — 7 aprovados e 3 reprovados
  When abro a página "Relatório da Turma"
  Then vejo uma seção de resumo mostrando a taxa de reprovação como "30%"
  AND a tela também exibe a mensagem: "De 10 alunos, 7 foram aprovados e 3 reprovados."

Cenário 2: Relatório da turma acessível apenas a professores
  Given que estou logado como aluno com usuário "aluno" e senha "123"
  When tento acessar a página "Relatório da Turma"
  Then sou redirecionado para uma tela de "Acesso Negado"
  And a tela exibe a mensagem: "Acesso negado"

Cenário 3: Gerar relatório para uma turma onde nenhuma nota foi lançada
  Given that eu estou logado como professor de login “prof” e senha “123”
  And a disciplina “Cálculo I” possui 25 alunos matriculados, mas nenhuma nota final foi registrada
  When eu gero o relatório de desempenho da turma
  Then a tabela de alunos exibe todos os 25 alunos com o valor “-” no campo da nota
  And os indicadores “taxa de aprovação”, “média de notas” e “taxa abaixo da média” exibem o valor “N/D” (Não disponível)

Cenário 4: Gerar relatório de uma turma sem alunos matriculados
  Given that eu estou logado como professor de login “prof” e senha “123”
  And a disciplina “Sociologia Avançada” não possui nenhum aluno matriculado
  When eu tento gerar o relatório de desempenho para essa turma
  Then o sistema exibe a mensagem: “Não é possível gerar o relatório. Nenhum aluno matriculado nesta turma.”
  And nenhum gráfico ou tabela de alunos é exibido