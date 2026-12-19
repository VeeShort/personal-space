class HttpClient {
  static #apiUrl = 'https://api.roasted-shorts.online';
  // static #apiUrl = 'http://localhost:5101';

  static post({ url, data }) {
    return this.makeRequest({
      method: 'POST',
      url,
      data,
    });
  }

  static get({ url, data }) {
    return this.makeRequest({
      method: 'GET',
      url,
      data: (new URLSearchParams(data)).toString()
    });
  }

  static async makeRequest({ method = 'GET', url, data }) {
    let requestUrl = `${this.#apiUrl}${url}`;
    const options = {
      method,
    };

    switch (method.toLowerCase()) {
      case 'post':
        options['body'] = JSON.stringify(data);
        options['headers'] = {
          'Content-Type': 'application/json'
        };
        break;
      case 'get':
        if (data) {
          requestUrl += `?${data}`;
        }
        break;
      default:
        break;
    }

    try {
      const response = await fetch(requestUrl, { ...options });

      if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`);
      }

      if (response.status === 204) {
        return null;
      }

      return await response.json();
    } catch (err) {
      this.handleError(err);

      return {
        ok: false
      };
    }
  }

  static handleError(error) {
    console.error(error);
  }
}
