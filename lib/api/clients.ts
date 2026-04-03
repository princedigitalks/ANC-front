const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

export interface Client {
  _id?: string;
  id: string; // Required for frontend components
  name: string;
  industry: string;
  contact: string;
  activeAmcs: number;
  status: 'active' | 'inactive' | 'pending';
  lastActivity?: string | Date;
  createdAt?: string;
}

const getHeaders = () => {
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
  return {
    'Content-Type': 'application/json',
    ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
  };
};

export const fetchClients = async (): Promise<Client[]> => {
  const res = await fetch(`${API_BASE_URL}/clients`, {
    headers: getHeaders(),
  });
  const json = await res.json();
  if (!json.success) throw new Error(json.message);
  return json.data.map((c: any) => ({ ...c, id: c._id }));
};

export const createClient = async (client: Omit<Client, '_id' | 'id'>): Promise<Client> => {
  const res = await fetch(`${API_BASE_URL}/clients`, {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify(client),
  });
  const json = await res.json();
  if (!json.success) throw new Error(json.message);
  return { ...json.data, id: json.data._id };
};

export const updateClient = async (id: string, client: Partial<Client>): Promise<Client> => {
  const res = await fetch(`${API_BASE_URL}/clients/${id}`, {
    method: 'PUT',
    headers: getHeaders(),
    body: JSON.stringify(client),
  });
  const json = await res.json();
  if (!json.success) throw new Error(json.message);
  return { ...json.data, id: json.data._id };
};

export const deleteClient = async (id: string): Promise<void> => {
  const res = await fetch(`${API_BASE_URL}/clients/${id}`, {
    method: 'DELETE',
    headers: getHeaders(),
  });
  const json = await res.json();
  if (!json.success) throw new Error(json.message);
};
