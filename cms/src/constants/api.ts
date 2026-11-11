export class Api {
  private static readonly prefix = '/api';

  static get login(): string {
    return this.withPrefix('login');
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
