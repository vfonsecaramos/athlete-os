# Viking Army

App de treino de força para o ecrã principal do telemóvel, em português e inglês. Funciona sem rede e não recolhe estatísticas.

**Abrir:** https://vfonsecaramos.github.io/athlete-os/

- **iPhone:** abre no Safari, toca em Partilhar e depois em "Adicionar ao ecrã principal".
- **Android:** abre no Chrome, menu ⋮ e depois "Adicionar ao ecrã principal".

## Dois perfis

- **Atleta:** cria a conta, preenche os números e treina. Em Plano > Personal escreve o e-mail do personal para lhe dar acesso, e tira-o quando quiser.
- **Personal:** cria a conta com esse e-mail e confirma-o pelo link que recebe. Os alunos que lhe deram acesso aparecem sozinhos, e dita ou escreve o plano de cada um. Em qualquer ecrã carrega em **Falar** e diz, por exemplo, "treino do João, na segunda agachamento 5 por 5 com 100 quilos": a app percebe o aluno, mostra como fica e só muda com um toque.
- **Sem conta:** a app funciona só naquele telemóvel. O plano e a cópia de segurança passam por ficheiro, em Definições.

Com conta, os treinos ficam na Firebase (Google), em servidores na Bélgica, e só os vê o próprio e quem ele autorizar. As fotografias e os vídeos ficam no telemóvel. A chave que está na página identifica o projeto e é pública por natureza: quem decide os acessos são as regras no servidor.

## Licenças

O logótipo Viking Army pertence ao personal trainer da marca e não está incluído em nenhuma licença aberta. Os desenhos viking foram feitos para esta app. Os resultados de powerlifters vêm do [OpenPowerlifting](https://www.openpowerlifting.org), em domínio público. As fases de força seguem o guia público da [Juggernaut Training Systems](https://www.jtsstrength.com/periodization-powerlifting-definitive-guide/), sem ligação à marca.

As contas usam o [Firebase JavaScript SDK](https://github.com/firebase/firebase-js-sdk) (Apache 2.0).

As figuras 3D e os movimentos são de [talktofit-3d-exercises](https://github.com/cihataykas/talktofit-3d-exercises) (MIT), as máquinas de [gym3d](https://github.com/devteamdrew/gym3d) (MIT) e o desenho 3D usa [three.js](https://threejs.org) (MIT). Os textos completos estão no ficheiro `LICENCAS.txt` dentro da pasta `fig-…`.

A leitura do corpo nos vídeos usa a [MediaPipe](https://github.com/google-ai-edge/mediapipe) e o modelo Pose Landmarker, da Google (Apache 2.0). Corre no próprio telemóvel: os vídeos não são enviados e o registo de utilização da biblioteca foi retirado. Os textos estão em `LICENSE` e `NOTICE` dentro da pasta `pose-…`.

Os movimentos são calculados, não filmados, e não substituem um treinador.
