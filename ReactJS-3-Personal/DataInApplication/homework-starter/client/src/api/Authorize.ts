// api.ts
export interface Authorize {
  id: string;
  email: string;
  password?: string;
  username?: string;
}

export async function registerUser(data: Omit<Authorize, 'id'>): Promise<Authorize | null> {
  try {
    const response = await fetch('http://localhost:4000/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json',
       },
      credentials: 'include', // если авторизация устанавливает куки
      body: JSON.stringify(data),
    });
    const text = await response.text();
    if (!response.ok) {
      const errorData = text ? JSON.parse(text) : null;
      throw new Error(errorData?.message || 'Ошибка при регистрации');
    }
    console.log(response)
    return JSON.parse(text);
  } catch (error) {
    console.error(error);
    throw error;
  }
}

export async function getCurrentUser(): Promise<Authorize | null> {
  try {
    const response = await fetch('http://localhost:4000/users/me', {
      method: 'GET',
      credentials: 'include',
    });
    if (!response.ok) throw new Error(`Ошибка ${response.status}`);
    const data: Authorize = await response.json();
    console.log('response', data)

    return data;
  } catch (error) {
    console.error(error);
    throw error;
  }
}
  export async function loginUser(data: { email: string; password: string }): Promise<void> {
    try {
      const response = await fetch('http://localhost:4000/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
        credentials: 'include', // если авторизация устанавливает куки
      });
      const text = await response.text();
      if (!response.ok) {
        const errorData = text ? JSON.parse(text) : null;
        throw new Error(errorData?.message || 'Ошибка при авторизации');
      }
      return;
    } catch (error) {
      console.error(error);
      throw error;
    }
  }

export async function logoutUser(): Promise<boolean> {
  try {
    const response = await fetch('http://localhost:4000/logout', {
      method: 'POST',
      credentials: 'include',
    });
    if (!response.ok) throw new Error(`Ошибка ${response.status}`);
    return true;
  } catch (error) {
    console.error(error);
    return false;
  }
}