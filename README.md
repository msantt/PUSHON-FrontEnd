# PushOn

**App mobile de desafios fitness em grupo.** Os participantes entram em grupos, apostam um valor em desafios e comprovam cada treino com foto e localização. Quem cumpre, sobe no ranking e divide o prêmio.

![React Native](https://img.shields.io/badge/React_Native-0.79-61DAFB?logo=react&logoColor=black)
![Expo](https://img.shields.io/badge/Expo-53-000020?logo=expo&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![Cloudinary](https://img.shields.io/badge/Cloudinary-3448C5?logo=cloudinary&logoColor=white)

Projeto em equipe do curso técnico no SENAI. Este repositório é o **front-end**; as regras de negócio ficam no back-end em Java + Spring Boot (PUSHON-BackEnd).

---

## Sumário

- [Sobre](#sobre)
- [Funcionalidades](#funcionalidades)
- [Como funciona o check-in](#como-funciona-o-check-in)
- [Arquitetura](#arquitetura)
- [Rodar na sua máquina](#rodar-na-sua-máquina)
- [Equipe](#equipe)
- [Limites conhecidos](#limites-conhecidos)

---

## Sobre

A ideia é usar o compromisso financeiro contra o sedentarismo. Um grupo cria um desafio (por exemplo, treinar 4 vezes por semana durante 30 dias), cada participante aposta um valor e registra seus treinos com check-in. No fim, o ranking define quem leva o prêmio.

O app cuida das telas e da experiência; validação das apostas, cálculo do ranking e divisão do prêmio são feitos no servidor.

---

## Funcionalidades

| Área | O que o usuário faz |
| --- | --- |
| **Conta** | Cadastro em 4 etapas (com foto de perfil), login e recuperação de senha |
| **Grupos** | Cria grupos, encontra grupos existentes e entra neles |
| **Desafios** | Cria desafios com datas e valor de aposta, participa, acompanha e desiste |
| **Check-in** | Comprova o treino com foto e localização |
| **Ranking** | Vê a classificação de cada desafio |
| **Carteira** | Deposita e saca saldo para as apostas |
| **Perfil** | Edita o próprio perfil e visita o de outros participantes |
| **Notificações** | Recebe avisos do app |

---

## Como funciona o check-in

```mermaid
flowchart LR
    A[Localização<br/>expo-location] --> B[Foto do treino<br/>expo-camera]
    B --> C[Envio da foto<br/>Cloudinary]
    C --> D[Check-in salvo<br/>back-end]
    D --> E[Ranking atualizado]
```

Cada passo é um componente próprio (`LocationStep`, `PhotoCaptureStep`, `LoadingStep`, `ConfirmationStep`) orquestrado por `pages/CheckInFlow.js`.

---

## Arquitetura

```text
PUSHON-FrontEnd/
├── App.js                # Ponto de partida do app
├── navigation/           # Rotas entre as telas (React Navigation)
├── pages/                # Telas: login, cadastro, grupos, desafios, ranking, perfil...
├── components/           # Peças reutilizáveis: botões, cards, modais, etapas do check-in
├── services/
│   ├── api.js            # Todas as chamadas ao back-end
│   ├── cloudinaryService.js
│   └── geolocationService.js
├── src/context/          # AuthContext: usuário logado
├── styles/               # Tema e estilos globais
└── assets/               # Fontes, ícones e imagens
```

| Tecnologia | Para quê |
| --- | --- |
| **React Native + Expo** | App para Android e iOS com um só código |
| **React Navigation** | Navegação entre as telas |
| **Context API** | Estado do usuário logado |
| **AsyncStorage** | Guardar dados no próprio aparelho |
| **expo-camera / expo-image-picker** | Foto do check-in e do perfil |
| **expo-location** | Localização do check-in |
| **Cloudinary** | Hospedagem das imagens |

---

## Rodar na sua máquina

**Pré-requisitos:** Node.js 20 LTS e o app **Expo Go** no celular (ou um emulador Android/iOS).

**1. Instale as dependências**

```bash
git clone https://github.com/msantt/PUSHON-FrontEnd.git
cd PUSHON-FrontEnd
npm install
```

**2. Configure o ambiente:** copie o `.env.example` para `.env` e preencha.

```bash
cp .env.example .env
```

| Variável | O que é |
| --- | --- |
| `EXPO_PUBLIC_API_URL` | Endereço do back-end, ex.: `http://192.168.0.10:8080` |
| `EXPO_PUBLIC_CLOUDINARY_CLOUD_NAME` | Nome da conta no Cloudinary |
| `EXPO_PUBLIC_CLOUDINARY_UPLOAD_PRESET` | Upload preset usado para as fotos |

O `.env` não vai para o Git: endereços e contas ficam fora do repositório. Se faltar alguma variável, o app avisa.

**3. Suba o app**

```bash
npx expo start
```

Escaneie o QR code com o Expo Go. O celular e o computador precisam estar na mesma rede.

---

## Equipe

| | |
| --- | --- |
| Caroline Rocha | [@CarolRN1611](https://github.com/CarolRN1611) |
| Hítalon Saimon | [@HSaimon](https://github.com/HSaimon) |
| Marlon Santos | [@msantt](https://github.com/msantt) |

---

## Limites conhecidos

- **Depende do back-end rodando:** sem ele, as telas abrem mas não carregam dados.
- **Sem testes automatizados.**
- **Upload sem assinatura:** o envio de fotos usa um *upload preset* público do Cloudinary. O ideal seria o back-end assinar cada upload.
- **Sem licença definida:** todos os direitos reservados aos autores.
