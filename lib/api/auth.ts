const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

export interface User {
  _id: string;
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'manager' | 'viewer';
}

export interface AuthResponse {
  success: boolean;
  message: string;
  data: {
    token: string;
    user: User;
  };
}

export const login = async (email: string, password: string): Promise<AuthResponse['data']> => {
  const res = await fetch(`${API_BASE_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  const json = await res.json();
  if (!json.success) throw new Error(json.message);
  return { ...json.data, user: { ...json.data.user, id: json.data.user._id } };
};

export const signup = async (userData: any): Promise<AuthResponse['data']> => {
  const res = await fetch(`${API_BASE_URL}/auth/signup`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(userData),
  });
  const json = await res.json();
  if (!json.success) throw new Error(json.message);
  return { ...json.data, user: { ...json.data.user, id: json.data.user._id } };
};
