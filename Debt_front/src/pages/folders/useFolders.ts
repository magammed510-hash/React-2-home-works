import { useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { addFolder, deleteFolder, getDebts, getFolders } from '../../api/requests';

const schema = z.object({
  name: z.string().min(1, 'required'),
});

export function useFolderDetails(debts) {
  const [selected, setSelected] = useState({ id: null, name: '' });
  const dialog = useRef(null);
  const list = debts.filter((debt) => debt.folder_id === selected.id);

  function openDetails(folder) {
    setSelected(folder);
    dialog.current.showModal();
  }

  function closeDetails() {
    dialog.current.close();
  }

  return { dialog, selected, list, openDetails, closeDetails };
}

export function useFolders() {
  const { t } = useTranslation();
  const queryClient = useQueryClient();
  const [open, setOpen] = useState(false);

  const { data: folders = [] } = useQuery({
    queryKey: ['folders'],
    queryFn: getFolders,
  });
  const { data: debts = [] } = useQuery({ queryKey: ['debts'], queryFn: getDebts });

  const { register, handleSubmit, reset, formState } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { name: '' },
  });

  const add = useMutation({
    mutationFn: addFolder,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['folders'] });
      reset();
      setOpen(false);
    },
  });

  const remove = useMutation({
    mutationFn: deleteFolder,
    onSuccess: () => queryClient.invalidateQueries(),
  });

  function sumFolder(folderId, direction) {
    let total = 0;
    for (const debt of debts) {
      if (debt.folder_id === folderId && debt.direction === direction) {
        total += debt.amount - debt.paid;
      }
    }
    return total;
  }

  const folderList = [{ id: null, name: t('noFolder') }, ...folders];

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

  function removeFolder(id) {
    remove.mutate(id);
  }

  const onSubmit = handleSubmit(sendForm);

  return {
    t,
    open,
    debts,
    folderList,
    sumFolder,
    register,
    formState,
    add,
    openForm,
    closeForm,
    clickOutside,
    onSubmit,
    removeFolder,
  };
}
