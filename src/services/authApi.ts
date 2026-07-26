interface LoginPayload {
  email: string;
  password: string;
}

interface LoginResponse {
  accessToken: string;
  displayName: string;
}

const DEMO_EMAIL = 'admin@example.com';
const DEMO_PASSWORD = 'Admin@123';

export const authApi = {
  async login(payload: LoginPayload): Promise<LoginResponse> {
    // Simulate an auth API and issue a pseudo token for demo/prototyping.
    await new Promise((resolve) => setTimeout(resolve, 350));

    if (payload.email !== DEMO_EMAIL || payload.password !== DEMO_PASSWORD) {
      throw new Error('Invalid credentials. Try admin@example.com / Admin@123');
    }

    return {
      accessToken: `demo-token-${Date.now()}`,
      displayName: 'Admin User',
    };
  },
};
