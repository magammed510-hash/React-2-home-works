import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { getUsers } from '../../api/requests';

export function useUsers() {
  const { t } = useTranslation();
  const [search, setSearch] = useState('');

  const { data: users = [], isPending } = useQuery({
    queryKey: ['users'],
    queryFn: getUsers,
  });

  const textToFind = search.trim().toLowerCase();
  const list = users.filter((user) => {
    return user.username.toLowerCase().includes(textToFind);
  });

  function searchText(event: React.ChangeEvent<HTMLInputElement>) {
    setSearch(event.target.value);
  }

  return { t, search, list, isPending, searchText };
}
