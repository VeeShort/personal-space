import { environment } from '../environments/environment';

export class Api {
  private static readonly prefix = environment.apiUrl;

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
