(async function () {
  getMessages();

  const formContainer = document.getElementById('form-guestbook');
  const form = document.querySelector('#form-guestbook form');

  const container = document.getElementById('messages');
  const errTemplate = document.getElementById('error-template');
  const emptyTemplate = document.getElementById('empty-template');
  const messageTemplate = document.getElementById('message-template');
  const closeFormBtn = document.getElementById('close-form');
  const showFormBtn = document.getElementById('show-form');

  function showForm() {
    formContainer.classList.remove('hidden');
  }

  function hideForm() {
    form.reset();
    formContainer.classList.add('hidden');
  }

  async function onFormSubmit(event) {
    event.preventDefault();

    const formData = new FormData(form);

    hideForm();

    const message = await HttpClient.post({
      url: '/guestbook/message',
      data: {
        username: (formData.get('username') ?? '').trim(),
        message: (formData.get('message') ?? '').trim(),
        website: (formData.get('website') ?? '').trim()
      },
    });

    const msgNodes = document.querySelectorAll('.message');

    if (!msgNodes.length) {
      container.replaceChildren();
    }

    addMessage(message, true);

    updateSignMessage();
  }

  function render(messages) {
    container.replaceChildren();

    if (!messages.length) {
      showEmptyMessage();

      return;
    }

    messages.forEach(message => addMessage(message));
  }

  function showEmptyMessage() {
    const emptyNode = emptyTemplate.content.cloneNode(true);

    container.appendChild(emptyNode);
  }

  function addMessage(message, prepend = false) {
    const item = messageTemplate.content.cloneNode(true);

    item.querySelector('.username').textContent = message.username;
    item.querySelector('.message').textContent = message.message;

    const website = item.querySelector('.website');

    if (message.website) {
      website.href = normalizeUrl(message.website);
      website.textContent = message.website;
    } else {
      website.remove();
    }

    const dateFormatted = new Intl.DateTimeFormat(undefined, {
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(new Date(message.createdAt));

    item.querySelector('.date').textContent = dateFormatted;

    prepend
      ? container.prepend(item)
      : container.appendChild(item);
  }

  async function getMessages() {
    const messages = await HttpClient.get({
      url: '/guestbook/messages',
    });

    if (messages) {
      setTimeout(() => {
        render(messages);
      }, 500);
    } else {
      showError();
    }
  }

  function showError() {
    container.replaceChildren();

    const errTpl = errTemplate.content.cloneNode(true);

    container.appendChild(errTpl);
  }

  function normalizeUrl(url) {
    url = url.trim();

    if (!/^https?:\/\//i.test(url)) {
      url = `https://${url}`;
    }

    return url;
  }

  closeFormBtn.addEventListener('click', () => { hideForm(); });
  showFormBtn.addEventListener('click', () => { showForm(); });
  form.addEventListener('submit', (event) => { onFormSubmit(event); });
})();
