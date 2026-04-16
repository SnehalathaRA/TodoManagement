export class SignupDto {
  name: string;
  email: string;
  username: string;
  phone: string;
  password: string;
}

export class LoginDto {
  identifier: string; 
  password: string;
}