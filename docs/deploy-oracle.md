# Deploy automático e isolado na Oracle Cloud

**Estado:** nenhum comando foi executado na VM Oracle e nenhum container foi iniciado nela. Build e preview temporários foram executados em um ambiente separado; isso não representa deploy na Oracle. O workflow automático continua desativado e o GitHub permanece privado.

## Arquitetura

- Um push em `main` pode iniciar o deploy quando `OCI_DEPLOY_ON_PUSH=true`. Um commit local, antes do push/merge, não publica nada.
- O job de build roda em ARM64, executa os testes e constrói uma imagem Docker. A imagem é testada com usuário não-root, filesystem somente leitura e limites de recursos. O job a entrega como artefato privado do próprio workflow, com retenção de um dia.
- Um segundo job, em runner limpo e sem checkout do repositório, transmite o artefato por SSH. Esse job usa somente a chave SSH e a chave de host fixada. Não há token GitHub/GHCR persistente ou enviado à VM.
- Na VM, uma conta dedicada usa Docker **rootless**. O receptor SSH aceita um único formato de comando, limita o arquivo comprimido a 512 MiB, a expansão a 2 GiB e a imagem a 1 GiB. Exige pelo menos 5 GiB livres antes da transferência e 1 GiB após carregar a imagem, confere arquitetura, aplica o Compose e verifica HTTP. Se a versão nova falhar, tenta reativar a imagem anterior.
- O Compose publica somente `127.0.0.1:3001:3000`. Nginx continua no host, encaminhando a Trezê para `127.0.0.1:3000` e o portfólio para `127.0.0.1:3001`. Não vamos mover nem alterar a Trezê.

A porta 3001 não ficará acessível diretamente pela Internet. Para a primeira publicação por IP, o endereço será `http://IP-PÚBLICO` pela porta 80, através do Nginx. É HTTP sem TLS; depois, configure o domínio e HTTPS. Não abra 3001.

## Configuração do GitHub

Crie o ambiente `producao`, restrinja-o a `main` e mantenha a action `Verificação` obrigatória na proteção de `main`. Revise qualquer alteração em `.github/workflows/**`. O deploy não deve ser ativado enquanto o ambiente não estiver restrito e a origem SSH não puder ser limitada com segurança.

Configure estas *repository variables*:

- `OCI_DEPLOY_ON_PUSH`: ausente ou `false` durante a preparação; mude para `true` somente depois de validar tudo.
- `OCI_HOST`: IP público ou hostname usado para SSH, sem esquema e sem porta.
- `OCI_SSH_PORT`: normalmente `22`.
- `OCI_USER`: `portfolio-deploy`.
- `OCI_TARGET_ARCH`: `aarch64`, confirmado na VM.
- `NEXT_PUBLIC_SITE_URL`: inicialmente `http://IP-PÚBLICO` (sem caminho ou porta explícita); quando houver domínio, troque para a origem HTTPS e faça novo deploy.

No ambiente `producao`, cadastre apenas estes secrets:

- `OCI_SSH_PRIVATE_KEY`: chave Ed25519 exclusiva para deploy.
- `OCI_KNOWN_HOSTS`: chave pública do host SSH, conferida por fingerprint em canal confiável.

Não use `ssh-keyscan` no workflow para confiar automaticamente no primeiro host. Não envie senha, chave privada ou token pelo chat. Não é necessário criar pacote GHCR ou guardar credencial de registro na VM.

O workflow aceita apenas pushes em `main`; PRs não recebem secrets. Se a proteção do ambiente não puder ser limitada a `main` no plano GitHub disponível, mantenha `OCI_DEPLOY_ON_PUSH=false`.

## Preparação da VM, ainda pendente

A VM informada é Ubuntu 24.04 ARM64. Nginx já atende a Trezê na porta 3000 e a porta local 3001 estava livre na última verificação feita por você. Antes de instalar qualquer coisa, confirme se a Trezê depende de um Docker rootful existente. **Não pare, desative ou reinstale o Docker global:** isso poderia interromper a Trezê.

A preparação terá estes componentes, instalados e conferidos antes de ativar o workflow:

1. Docker Engine rootless e seus pré-requisitos oficiais (`uidmap`, `newuidmap`/`newgidmap`, `rootlesskit` e `slirp4netns`, conforme a instalação disponível). A configuração rootless deve pertencer a `portfolio-deploy`, com serviço de usuário e `linger`; não adicionar essa conta ao grupo `docker` nem ao `sudo`.
2. Conta `portfolio-deploy` com faixa exclusiva em `/etc/subuid` e `/etc/subgid`, home próprio e daemon acessível pelo socket `/run/user/UID/docker.sock`. O Docker rootful, se usado pela Trezê, deve permanecer intacto.
3. Diretório `/srv/portfolio-pedro`, pertencente a `portfolio-deploy` e modo `0700`, com espaço livre suficiente. O daemon e o Compose plugin rootless precisam funcionar antes do primeiro deploy.
4. `/etc/portfolio-pedro/compose.yaml` e seu diretório, copiados do repositório e mantidos por `root`, sem escrita para a conta de deploy. O arquivo `deploy/oci/portfolio-compose.service` será instalado como unidade **de usuário** do `portfolio-deploy`.
5. `deploy/oci/receive-image.py` copiado para `/usr/local/sbin/portfolio-receive-image`, pertencente a `root:root`, modo `0755`, e testado com `python3 -m py_compile`.
6. Trecho `deploy/oci/portfolio-deploy-sshd.conf` aplicado no final de `/etc/ssh/sshd_config` (não como drop-in antes de outras diretivas globais) e validado com `sudo sshd -t`. Confira também a configuração efetiva para a conta restrita: `sudo sshd -T -C user=portfolio-deploy,host=localhost,addr=127.0.0.1 | grep -E '^(disableforwarding|allowstreamlocalforwarding|allowtcpforwarding|allowagentforwarding|permittty|forcecommand) '`. O resultado deve manter todos os encaminhamentos desligados e aplicar o `ForceCommand`. A chave autorizada ficará em arquivo root-owned `/etc/ssh/authorized_keys/portfolio-deploy`; a conta não terá shell interativo nem TTY.
7. Um host separado no Nginx para o IP, encaminhando para `http://127.0.0.1:3001`. Preserve sem alterações o bloco `treze-ecommerce.duckdns.org` → `127.0.0.1:3000`; valide a configuração antes de recarregar Nginx.

A instalação exata ainda depende de verificar o Docker rootful e a regra de entrada SSH da VM. O runner hospedado pelo GitHub pode sair por IP variável: não libere SSH para `0.0.0.0/0` como atalho. Escolha antes uma origem estável/rede privada, OCI Bastion ou outro caminho controlado. O deploy automático permanece desligado até isso estar resolvido.

## Ativação, depois da preparação

1. Confirmar que a Trezê continua acessível e que o daemon rootless do portfólio funciona sem interferir nela.
2. Configurar o Nginx para o IP e verificar localmente a resposta em `127.0.0.1:3001`; não expor essa porta na regra de segurança da OCI.
3. Configurar as variáveis, os dois secrets, proteção de `main`, restrição do ambiente `producao` e acesso SSH de origem limitada.
4. Fazer um primeiro deploy acompanhado. Só então mudar `OCI_DEPLOY_ON_PUSH` para `true` para publicar automaticamente os próximos pushes/merges em `main`.
5. Validar a página pelo IP, logs e rollback. Ao adicionar domínio, atualizar `NEXT_PUBLIC_SITE_URL`, configurar DNS e HTTPS no Nginx e publicar novamente.

## Arquivos do setup

- `.github/workflows/deploy-oci.yml`: build/teste ARM64 e transferência SSH por push em `main`, opt-in.
- `Dockerfile` e `.dockerignore`: imagem multi-stage; a aplicação roda como usuário não-root.
- `deploy/oci/compose.yaml`: container endurecido, limites de recursos e bind somente em loopback.
- `deploy/oci/receive-image.py`: receptor SSH, limites do artefato, Docker rootless, health check e rollback.
- `deploy/oci/portfolio-compose.service`: inicialização do Compose via systemd de usuário.
- `deploy/oci/portfolio-deploy-sshd.conf`: restrição da conta SSH de deploy.
- `tests/test_oci_image_receiver.py`: testes do parser, limites, tags, estado e sinais do receptor.

O receptor limita a transferência/pré-validação a 15 minutos e usa timeouts individuais para carregar a imagem, iniciar o Compose e verificar saúde. O job de deploy tem limite de 40 minutos para acomodar uma falha e a tentativa de rollback. Sinais de encerramento são adiados durante a promoção/rollback para que a resposta reflita o estado final confirmado, em vez de reportar falha depois de uma promoção concluída.

## Referências oficiais

- [Docker Engine: rootless mode](https://docs.docker.com/engine/security/rootless/)
- [Docker Engine: rootless mode e configuração](https://docs.docker.com/engine/security/rootless/)
- [Next.js: self-hosting](https://nextjs.org/docs/app/guides/self-hosting)
- [Next.js: standalone output](https://nextjs.org/docs/app/api-reference/config/next-config-js/output)
- [GitHub Actions: secure use](https://docs.github.com/en/actions/reference/security/secure-use)
- [GitHub Actions: runners](https://docs.github.com/en/actions/reference/runners/github-hosted-runners)
- [GitHub Actions: deployment environments](https://docs.github.com/en/actions/how-tos/deploy/configure-and-manage-deployments/manage-environments)
- [Oracle Cloud: Bastion](https://docs.oracle.com/en-us/iaas/Content/Bastion/Concepts/bastionoverview.htm)
- [Oracle Cloud: Network Security Groups](https://docs.oracle.com/en-us/iaas/Content/Network/Concepts/networksecuritygroups.htm)
