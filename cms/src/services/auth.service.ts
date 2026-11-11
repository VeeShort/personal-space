import { Service } from '@angular/core';

@Service()
export class AuthService {
  isAuthorized() {
    return true;
  }
}
