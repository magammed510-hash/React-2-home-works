import { money } from '../../api/requests';
import { useContacts } from './useContacts';

const Contacts = () => {
  const {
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
  } = useContacts();

  return (
    <div className="page">
      <div className="page-head">
        <h1>{t('contacts')}</h1>
        <button className="btn" onClick={openForm}>
          {t('addContact')}
        </button>
      </div>

      <div className="card">
        <div className="search">
          <input
            placeholder={t('search')}
            value={search}
            onChange={searchText}
          />
        </div>

        <table>
          <thead>
            <tr>
              <th>{t('fullName')}</th>
              <th>{t('phone')}</th>
              <th>{t('netTotal')}</th>
              <th>{t('notes')}</th>
              <th>{t('actions')}</th>
            </tr>
          </thead>
          <tbody>
            {list.map((contact) => (
              <tr key={contact.id}>
                <td>{contact.name}</td>
                <td>{contact.phone}</td>
                <td>
                  {money(netTotal(contact.id))} <small>TJS</small>
                </td>
                <td>{contact.note}</td>
                <td>
                  <button
                    className="small danger"
                    onClick={() => removeContact(contact.id)}
                  >
                    {t('delete')}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {list.length === 0 && <p className="center muted">{t('empty')}</p>}
      </div>

      {open && (
        <div className="overlay" onClick={clickOutside}>
          <form
            className="modal"
            onSubmit={onSubmit}
          >
            <h2 className="modal-title">{t('addContact')}</h2>

            <label>{t('name')} *</label>
            <input placeholder={t('name')} {...register('name')} />
            {formState.errors.name && <p className="field-error">{t('required')}</p>}

            <label>{t('phone')}</label>
            <input placeholder="+992" {...register('phone')} />

            <label>{t('folder')}</label>
            <select {...register('folder')}>
              <option value="">{t('none')}</option>
              {folders.map((folder) => (
                <option key={folder.id} value={folder.id}>
                  {folder.name}
                </option>
              ))}
            </select>

            <label>{t('notes')}</label>
            <textarea {...register('note')} />

            <div className="modal-actions">
              <button type="button" className="link" onClick={closeForm}>
                {t('cancel')}
              </button>
              <button type="submit" className="btn" disabled={add.isPending}>
                {t('save')}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default Contacts;
