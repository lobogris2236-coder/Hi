const chats = [
  {
    id: 1,
    name: 'Equipo de Producto',
    status: '4 participantes · última actividad hace 2 min',
    unread: 2,
    messages: [
      {
        direction: 'incoming',
        text: 'Recordatorio: esta demo muestra solo la interfaz local y estados simulados.',
        time: '09:14',
        state: 'Informativo',
      },
      {
        direction: 'outgoing',
        text: 'Perfecto, así podemos explicar cómo se organiza una app de mensajería sin usar servicios reales.',
        time: '09:16',
        state: 'Leído',
      },
    ],
  },
  {
    id: 2,
    name: 'Soporte Demo',
    status: 'Bot de respuestas educativas',
    unread: 0,
    messages: [
      {
        direction: 'incoming',
        text: 'Hola. Puedes usar esta conversación para enseñar burbujas, timestamps y estados de lectura.',
        time: '08:40',
        state: 'Entregado',
      },
      {
        direction: 'incoming',
        text: 'También puedes buscar chats y alternar entre tema claro y oscuro.',
        time: '08:41',
        state: 'Entregado',
      },
    ],
  },
  {
    id: 3,
    name: 'Clase UX',
    status: 'Demostración de arquitectura cliente',
    unread: 1,
    messages: [
      {
        direction: 'incoming',
        text: '¿Qué partes tiene una app así? Lista de chats, panel de conversación, composer y persistencia.',
        time: 'Ayer',
        state: 'Entregado',
      },
    ],
  },
];

const stateCycle = ['Enviado', 'Entregado', 'Leído'];
let selectedChatId = chats[0].id;

const chatList = document.querySelector('#chatList');
const thread = document.querySelector('#messageThread');
const conversationName = document.querySelector('#conversationName');
const conversationStatus = document.querySelector('#conversationStatus');
const chatItemTemplate = document.querySelector('#chatItemTemplate');
const messageTemplate = document.querySelector('#messageTemplate');
const messageForm = document.querySelector('#messageForm');
const messageInput = document.querySelector('#messageInput');
const searchInput = document.querySelector('#searchInput');
const themeToggle = document.querySelector('#themeToggle');

function getSelectedChat() {
  return chats.find((chat) => chat.id === selectedChatId);
}

function formatPreview(message) {
  if (!message) return 'Sin mensajes todavía';
  return message.text.length > 52 ? `${message.text.slice(0, 52)}…` : message.text;
}

function renderChatList(filter = '') {
  chatList.innerHTML = '';
  const normalizedFilter = filter.trim().toLowerCase();
  const filteredChats = chats.filter((chat) =>
    [chat.name, chat.status].some((value) => value.toLowerCase().includes(normalizedFilter)),
  );

  filteredChats.forEach((chat) => {
    const node = chatItemTemplate.content.firstElementChild.cloneNode(true);
    const lastMessage = chat.messages.at(-1);
    node.classList.toggle('active', chat.id === selectedChatId);
    node.querySelector('.chat-name').textContent = chat.name;
    node.querySelector('.chat-time').textContent = lastMessage?.time ?? '--:--';
    node.querySelector('.chat-preview').textContent = formatPreview(lastMessage);
    node.querySelector('.chat-unread').textContent = chat.unread > 0 ? String(chat.unread) : '';
    node.querySelector('.chat-unread').style.visibility = chat.unread > 0 ? 'visible' : 'hidden';
    node.addEventListener('click', () => {
      selectedChatId = chat.id;
      chat.unread = 0;
      renderChatList(searchInput.value);
      renderConversation();
    });
    chatList.appendChild(node);
  });

  if (filteredChats.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'empty-state';
    empty.textContent = 'No hay coincidencias en la búsqueda local.';
    chatList.appendChild(empty);
  }
}

function renderConversation() {
  const chat = getSelectedChat();
  if (!chat) return;

  conversationName.textContent = chat.name;
  conversationStatus.textContent = chat.status;
  thread.innerHTML = '';

  chat.messages.forEach((message) => {
    const node = messageTemplate.content.firstElementChild.cloneNode(true);
    node.classList.add(message.direction);
    node.querySelector('.message-text').textContent = message.text;
    node.querySelector('.message-time').textContent = message.time;
    node.querySelector('.message-state').textContent = message.state;
    thread.appendChild(node);
  });

  thread.scrollTop = thread.scrollHeight;
}

function nextState(current) {
  const currentIndex = stateCycle.indexOf(current);
  return stateCycle[(currentIndex + 1) % stateCycle.length] ?? stateCycle[0];
}

messageForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const chat = getSelectedChat();
  if (!chat) return;

  const text = messageInput.value.trim();
  if (!text) return;

  const message = {
    direction: 'outgoing',
    text,
    time: new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' }),
    state: 'Enviado',
  };

  chat.messages.push(message);
  renderConversation();
  renderChatList(searchInput.value);
  messageInput.value = '';

  setTimeout(() => {
    message.state = nextState(message.state);
    renderConversation();
    renderChatList(searchInput.value);
  }, 900);

  setTimeout(() => {
    message.state = nextState(message.state);
    renderConversation();
    renderChatList(searchInput.value);
  }, 1800);

  setTimeout(() => {
    chat.messages.push({
      direction: 'incoming',
      text: 'Respuesta automática de la demo: aquí iría la lógica del servidor o bot en un sistema real.',
      time: new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' }),
      state: 'Entregado',
    });
    renderConversation();
    renderChatList(searchInput.value);
  }, 2400);
});

searchInput.addEventListener('input', (event) => {
  renderChatList(event.target.value);
});

themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark');
});

renderChatList();
renderConversation();
