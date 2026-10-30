# Deploy automático e isolado na Oracle Cloud

**Estado:** nenhum comando foi executado na VM Oracle e nenhum container foi iniciado nela. Build e preview temporários foram executados em um ambiente separado; isso não representa deploy na Oracle. O workflow automático continua desativado e o GitHub permanece privado.

## Arquitetura

- Um push em `main` pode iniciar o deploy quando `OCI_DEPLOY_ON_PUSH=true`. Um commit local, antes do push/merge, não publica nada.
- Depois da ativação, você não precisa clonar, fazer `git pull` ou manter uma sessão de GitHub no servidor. Faça o commit e o PR em seu computador ou pelo GitHub; o merge em `main` aciona o runner já registrado na Oracle.
- O job de build roda em ARM64, executa os testes e constrói uma imagem Docker. A imagem é testada com usuário não-root, filesystem somente leitura e limites de recursos. O job a entrega como artefato privado do próprio workflow, com retenção de um dia.
- O job de deploy roda em um runner self-hosted instalado no próprio host, sob a conta dedicada `portfolio-deploy`. O runner baixa o artefato do mesmo workflow e o entrega ao receptor local por stdin; não há SSH de entrada, chave SSH de deploy nem token pessoal do GitHub no servidor.
- Na VM, `portfolio-deploy` usa Docker **rootless**, sem grupos `docker` ou `sudo`. O receptor limita o arquivo comprimido a 512 MiB, a expansão a 2 GiB e a imagem a 1 GiB. Exige pelo menos 5 GiB livres antes da transferência e 1 GiB após carregar a imagem, confere arquitetura, aplica o Compose e verifica HTTP. Se a versão nova falhar, tenta reativar a imagem anterior.
- O runner self-hosted é persistente e pode ser comprometido por workflows que executam nele. Ele deve ser registrado somente neste repositório, executado como `portfolio-deploy`, e usado apenas pelo job de deploy em pushes confiáveis de `main`. PRs continuam sendo verificados em runner hospedado pelo GitHub; não adicione o runner à verificação de PR.
- O Compose publica somente `127.0.0.1:3001:3000`. Nginx continua no host, encaminhando a Trezê para `127.0.0.1:3000` e o portfólio para `127.0.0.1:3001`. Não vamos mover nem alterar a Trezê.

A porta 3001 não ficará acessível diretamente pela Internet. Para a primeira publicação por IP, o endereço será `http://IP-PÚBLICO` pela porta 80, através do Nginx. É HTTP sem TLS; depois, configure o domínio e HTTPS. Não abra 3001.

## Configuração do GitHub

O ambiente `producao` já está restrito a branches protegidas; `main` já exige PR e o check `verify`. Revise qualquer alteração em `.github/workflows/**`. O deploy permanece desligado até o runner self-hosted estar online e validado.

Configure estas *repository variables*:

- `OCI_DEPLOY_ON_PUSH`: ausente ou `false` durante a preparação; mude para `true` somente depois de validar tudo.
- `OCI_TARGET_ARCH`: `aarch64`, confirmado na VM.
- `NEXT_PUBLIC_SITE_URL`: inicialmente `http://IP-PÚBLICO` (sem caminho ou porta explícita); quando houver domínio, troque para a origem HTTPS e faça novo deploy.

Não são necessários secrets de SSH nem credenciais GHCR. O registro inicial do runner usa um token temporário gerado pelo GitHub; use-o somente nos comandos de configuração mostrados nas instruções da página **New self-hosted runner**, não o salve no repositório nem o envie pelo chat.

O deploy só é agendado em push para `main` e com `OCI_DEPLOY_ON_PUSH=true`. A verificação de PR continua em runner hospedado pelo GitHub. Não altere o deploy para rodar em `pull_request` nem direcione a verificação de PR ao runner self-hosted.

## Preparação da VM, ainda pendente

A VM informada é Ubuntu 24.04 ARM64. Nginx já atende a Trezê na porta 3000 e a porta local 3001 estava livre na última verificação feita por você. Antes de instalar qualquer coisa, confirme se a Trezê depende de um Docker rootful existente. **Não pare, desative ou reinstale o Docker global:** isso poderia interromper a Trezê.

A preparação terá estes componentes, instalados e conferidos antes de ativar o workflow:

1. Docker Engine rootless e seus pré-requisitos oficiais (`uidmap`, `newuidmap`/`newgidmap`, `rootlesskit` e `slirp4netns`, conforme a instalação disponível). A configuração rootless deve pertencer a `portfolio-deploy`, com serviço de usuário e `linger`; não adicionar essa conta ao grupo `docker` nem ao `sudo`. Se o Docker rootful da Trezê continuar ativo, use `dockerd-rootless-setuptool.sh install --force`; nunca pare nem desative o daemon rootful.
2. Conta `portfolio-deploy` com faixa exclusiva em `/etc/subuid` e `/etc/subgid`, home próprio e daemon acessível pelo socket `/run/user/UID/docker.sock`. O Docker rootful, se usado pela Trezê, deve permanecer intacto.
3. Diretório `/srv/portfolio-pedro`, pertencente a `portfolio-deploy` e modo `0700`, com espaço livre suficiente. O daemon e o Compose plugin rootless precisam funcionar antes do primeiro deploy.
4. `/etc/portfolio-pedro/compose.yaml` e seu diretório, copiados do repositório e mantidos por `root`, sem escrita para a conta de deploy. O arquivo `deploy/oci/portfolio-compose.service` será instalado como unidade **de usuário** do `portfolio-deploy`.
5. `deploy/oci/receive-image.py` copiado para `/usr/local/sbin/portfolio-receive-image`, pertencente a `root:root`, modo `0755`, e testado com `python3 -m py_compile`.
6. Runner self-hosted registrado no **repositório** `portfolio-pedro-colavite`, com label adicional `portfolio-deploy`. Na página GitHub **Settings → Actions → Runners → New self-hosted runner**, selecione Linux ARM64. Como `portfolio-deploy`, crie `~/actions-runner` e execute os comandos de download/configuração gerados pelo GitHub; acrescente `--labels portfolio-deploy`, mantendo os labels padrão `self-hosted`, `linux` e `ARM64`. O token mostrado ali expira; use-o somente nesse registro. Não é preciso guardar login pessoal do GitHub nem executar `git pull` no servidor: depois que o runner estiver online, os merges em `main` enviam os jobs automaticamente. Depois, como administrador da VM, instale e inicie o serviço do runner para executar como `portfolio-deploy`:

   ```bash
   sudo /home/portfolio-deploy/actions-runner/svc.sh install portfolio-deploy
   sudo /home/portfolio-deploy/actions-runner/svc.sh start
   sudo /home/portfolio-deploy/actions-runner/svc.sh status
   ```

   Confirme que o runner aparece **Online** no repositório. Não o execute como root, não adicione a conta a `docker`/`sudo` e não use esse runner para jobs de PR. Inicie-o somente depois do user manager e do Docker rootless estarem habilitados.
7. Um host separado no Nginx para o IP, encaminhando para `http://127.0.0.1:3001`. Preserve sem alterações o bloco `treze-ecommerce.duckdns.org` → `127.0.0.1:3000`; valide a configuração antes de recarregar Nginx.

O runner self-hosted inicia conexões de saída para o GitHub e o serviço de artefatos; o workflow não precisa abrir uma porta pública para receber deploy. Mantenha o acesso administrativo SSH da VM restrito como já estiver configurado. O runner é persistente: qualquer workflow autorizado a executá-lo roda como `portfolio-deploy` e pode alterar o Docker rootless e o portfólio. Por isso, mantenha a branch `main` protegida, revise os PRs antes de mesclar e nunca adicione esse runner aos workflows de PR. O opt-in permanece desligado até validar rootless, receptor, runner e Nginx.

## Ativação, depois da preparação

1. Confirmar que a Trezê continua acessível e que o daemon rootless do portfólio funciona sem interferir nela.
2. Configurar o Nginx para o IP e verificar localmente a resposta em `127.0.0.1:3001`; não expor essa porta na regra de segurança da OCI.
3. Confirmar que o runner do repositório está **Online** e executa como `portfolio-deploy`; testar que ele acessa apenas o Docker rootless.
4. Mudar `OCI_DEPLOY_ON_PUSH` para `true` e fazer um primeiro deploy acompanhado por meio de um PR/merge em `main`. Se passar, os próximos merges em `main` publicam automaticamente.
5. Validar a página pelo IP, logs e rollback. Ao adicionar domínio, atualizar `NEXT_PUBLIC_SITE_URL`, configurar DNS e HTTPS no Nginx e publicar novamente.

## Arquivos do setup

- `.github/workflows/deploy-oci.yml`: build/teste ARM64 no GitHub e deploy local pelo runner self-hosted em `main`, opt-in.
- `Dockerfile` e `.dockerignore`: imagem multi-stage; a aplicação roda como usuário não-root.
- `deploy/oci/compose.yaml`: container endurecido, limites de recursos e bind somente em loopback.
- `deploy/oci/receive-image.py`: validação do comando de deploy, limites do artefato, Docker rootless, health check e rollback.
- `deploy/oci/portfolio-compose.service`: inicialização do Compose via systemd de usuário.
- `tests/test_oci_image_receiver.py`: testes do parser, limites, tags, estado e sinais do receptor.

O receptor limita a transferência/pré-validação a 15 minutos e usa timeouts individuais para carregar a imagem, iniciar o Compose e verificar saúde. O job de deploy tem limite de 40 minutos para acomodar uma falha e a tentativa de rollback. Sinais de encerramento são adiados durante a promoção/rollback para que a resposta reflita o estado final confirmado, em vez de reportar falha depois de uma promoção concluída.

## Referências oficiais

- [Docker Engine: rootless mode](https://docs.docker.com/engine/security/rootless/)
- [Next.js: self-hosting](https://nextjs.org/docs/app/guides/self-hosting)
- [Next.js: standalone output](https://nextjs.org/docs/app/api-reference/config/next-config-js/output)
- [GitHub Actions: secure use](https://docs.github.com/en/actions/reference/security/secure-use)
- [GitHub Actions: adicionar runners self-hosted](https://docs.github.com/en/actions/how-tos/hosting-your-own-runners/managing-self-hosted-runners/adding-self-hosted-runners)
- [GitHub Actions: requisitos de rede do runner self-hosted](https://docs.github.com/en/actions/reference/runners/self-hosted-runners)
- [GitHub Actions: deployment environments](https://docs.github.com/en/actions/how-tos/deploy/configure-and-manage-deployments/manage-environments)
