export class Api {
  private static readonly prefix = 'http://localhost:5101/api';

  static get auth() {
    const prefix = 'auth';

    return {
      login: this.withPrefix(`${prefix}/login`),
      logout: this.withPrefix(`${prefix}/logout`),
    };
  }

  static get guestbook() {
    const prefix = 'guestbook';

    return {
      addMessage: this.withPrefix(`${prefix}/message`),
      getAllMessages: this.withPrefix(`${prefix}/messages`),
      deleteMessage: (id: string) => this.withPrefix(`${prefix}/message/${id}`),
    }
  }

  private static withPrefix(route: string): string {
    return `${this.prefix}/${route}`;
  }
};
