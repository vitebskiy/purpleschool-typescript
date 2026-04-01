import axios from 'axios';
interface User {
  firstName: string;
  lastName: string;
  email: string;
}

interface UsersResponse {
  users: User[];
}

enum RequestStatus {
  SUCCESS = 'Данные получены',
  ERROR = 'Ошибка запроса',
}

async function getUsers(): Promise<void> {
  try {
    const response = await fetch('https://dummyjson.com/users');

    if (!response.ok) {
      throw new Error(RequestStatus.ERROR);
    }

    const data: UsersResponse = await response.json() as UsersResponse;

    const users = data.users;

    users.forEach((user) => {
      console.log(`${user.firstName} ${user.lastName} - ${user.email}`);
    });

    console.log(RequestStatus.SUCCESS);
  } catch (error) {
    console.log(RequestStatus.ERROR);

    if (error instanceof Error) {
      console.log(error.message);
    } else {
      console.log('Неизвестная ошибка');
    }
  }
}

getUsers();
