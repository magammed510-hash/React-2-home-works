import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { addContact, deleteContact, getContacts, getDebts, getFolders } from '../../api/requests';

const schema = z.object({
  name: z.string().min(1, 'required'),
  phone: z.string(),
  note: z.string(),
  folder: z.string(),
});

export function useContacts() {
  const { t } = useTranslation();
  const queryClient = useQueryClient();
  const [search, setSearch] = useState('');
  const [open, setOpen] = useState(false);

  const { data: contacts = [] } = useQuery({
    queryKey: ['contacts'],
    queryFn: getContacts,
  });
  const { data: debts = [] } = useQuery({ queryKey: ['debts'], queryFn: getDebts });
  const { data: folders = [] } = useQuery({
    queryKey: ['folders'],
    queryFn: getFolders,
  });

  const { register, handleSubmit, reset, formState } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { name: '', phone: '', note: '', folder: '' },
  });

  function saveContact(form) {
    return addContact({
      name: form.name,
      phone: form.phone,
      note: form.note,
      folder_id: form.folder || undefined,
    });
  }

  const add = useMutation({
    mutationFn: saveContact,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['contacts'] });
      reset();
      setOpen(false);
    },
  });

  const remove = useMutation({
    mutationFn: deleteContact,
    onSuccess: () => queryClient.invalidateQueries(),
  });

  function netTotal(contactId) {
    let total = 0;
    for (const debt of debts) {
      if (debt.contact_id !== contactId) continue;
      const balance = debt.amount - debt.paid;
      if (debt.direction === 'they_owe_me') {
        total += balance;
      } else {
        total -= balance;
      }
    }
    return total;
  }

  const textToFind = search.toLowerCase();
  const list = contacts.filter((contact) => {
    return contact.name.toLowerCase().includes(textToFind);
  });

  function openForm() {
    setOpen(true);
  }

  function closeForm() {
    setOpen(false);
  }

  function sendForm(form: z.infer<typeof schema>) {
    add.mutate(form);
  }

  function clickOutside(event: React.MouseEvent<HTMLDivElement>) {
    if (event.target === event.currentTarget) closeForm();
  }

  function searchText(event: React.ChangeEvent<HTMLInputElement>) {
    setSearch(event.target.value);
  }

  function removeContact(id) {
    remove.mutate(id);
  }

  const onSubmit = handleSubmit(sendForm);

  return {
    t,
    search,
    open,
    folders,
    register,
    formState,
    add,
    list,
    netTotal,
    searchText,
    openForm,
    closeForm,
    clickOutside,
    onSubmit,
    removeContact,
  };
}
