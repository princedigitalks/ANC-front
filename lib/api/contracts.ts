const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

export interface Contract {
  _id?: string;
  id: string; // Required for frontend components
  client: string;
  service: string;
  value: string;
  startDate: string | Date;
  endDate: string | Date;
  status: 'active' | 'pending' | 'expired';
  createdAt?: string;
}

const getHeaders = () => {
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
  return {
    'Content-Type': 'application/json',
    ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
  };
};

export const fetchContracts = async (): Promise<Contract[]> => {
  const res = await fetch(`${API_BASE_URL}/contracts`, {
    headers: getHeaders(),
  });
  const json = await res.json();
  if (!json.success) throw new Error(json.message);
  return json.data.map((c: any) => ({ ...c, id: c._id }));
};

export const createContract = async (contract: Omit<Contract, '_id' | 'id'>): Promise<Contract> => {
  const res = await fetch(`${API_BASE_URL}/contracts`, {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify(contract),
  });
  const json = await res.json();
  if (!json.success) throw new Error(json.message);
  return { ...json.data, id: json.data._id };
};

export const updateContract = async (id: string, contract: Partial<Contract>): Promise<Contract> => {
  const res = await fetch(`${API_BASE_URL}/contracts/${id}`, {
    method: 'PUT',
    headers: getHeaders(),
    body: JSON.stringify(contract),
  });
  const json = await res.json();
  if (!json.success) throw new Error(json.message);
  return { ...json.data, id: json.data._id };
};

export const deleteContract = async (id: string): Promise<void> => {
  const res = await fetch(`${API_BASE_URL}/contracts/${id}`, {
    method: 'DELETE',
    headers: getHeaders(),
  });
  const json = await res.json();
  if (!json.success) throw new Error(json.message);
};
