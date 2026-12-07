import { environment } from '../environments/environment';

export class Api {
  private static readonly prefix = environment.apiUrl;

  static get auth() {
    const prefix = 'auth';

    return {
      login: this.withPrefix(`${prefix}/login`),
      logout: this.withPrefix(`${prefix}/logout`),
      me: this.withPrefix(`${prefix}/me`)
    };
  }

  static get guestbook() {
    const prefix = 'guestbook';

    return {
      addMessage: this.withPrefix(`${prefix}/message`),
      getAllMessages: this.withPrefix(`${prefix}/messages`),
      deleteMessage: (id: string) => this.withPrefix(`${prefix}/message/${id}`),
    };
  }

  static get photos() {
    const prefix = 'photos';

    return {
      all: this.withPrefix(`${prefix}`),
      delete: (id: string) => this.withPrefix(`${prefix}/${id}`),
    };
  }

  static get visit() {
    const prefix = 'visit';

    return {
      stats: this.withPrefix(`${prefix}/stats`)
    };
  }

  static get hit() {
    const prefix = 'hit';

    return {
      stats: this.withPrefix(`${prefix}/`)
    };
  }

  private static withPrefix(route: string): string {
    return `${this.prefix}/${route}`;
  }
};
