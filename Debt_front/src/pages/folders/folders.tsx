import { money } from '../../api/requests';
import './folders.css';
import { useFolders, useFolderDetails } from './useFolders';

const Folders = () => {
  const {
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
  } = useFolders();
  const { dialog, selected, list, openDetails, closeDetails } = useFolderDetails(debts);

  return (
    <div className="page">
      <div className="page-head">
        <h1>{t('folders')}</h1>
        <button className="btn" onClick={openForm}>
          {t('addFolder')}
        </button>
      </div>

      <div className="folders">
        {folderList.map((folder) => {
          const owesMe = sumFolder(folder.id, 'they_owe_me');
          const iOwe = sumFolder(folder.id, 'i_owe_them');
          return (
            <div key={folder.id} className="card folder">
              <button
                className="open-folder"
                aria-label={folder.name}
                onClick={() => openDetails(folder)}
              />
              <div className="folder-head">
                <h3>{folder.name}</h3>
                {folder.id && (
                  <button
                    className="small danger"
                    onClick={() => removeFolder(folder.id)}
                  >
                    {t('delete')}
                  </button>
                )}
              </div>
              <div className="folder-row">
                {t('netTotal')}
                <span className="green-text">{money(owesMe - iOwe)} TJS</span>
              </div>
              <div className="folder-row">
                {t('owesMe')}
                <span className="green-text">+{money(owesMe)} TJS</span>
              </div>
              <div className="folder-row">
                {t('iOwe')}
                <span className="red-text">-{money(iOwe)} TJS</span>
              </div>
            </div>
          );
        })}
      </div>

      <dialog className="payment-dialog" ref={dialog} aria-label={selected.name}>
        <div className="modal small-modal">
          <div className="folder-head">
            <h3>{selected.name}</h3>
            <button
              className="small"
              aria-label={t('cancel')}
              onClick={closeDetails}
            >
              ×
            </button>
          </div>
          {list.length === 0 && <p className="muted">{t('empty')}</p>}
          {list.map((debt) => {
            const lent = debt.direction === 'they_owe_me';
            return (
              <div className="folder-debt" key={debt.id}>
                <strong>{debt.contact_name}</strong>
                <div className="folder-row">
                  {lent ? t('lent') : t('borrowed')}
                  <span className={lent ? 'green-text' : 'red-text'}>
                    {money(debt.amount)} TJS
                  </span>
                </div>
                <div className="folder-row">
                  {lent ? t('owesMe') : t('iOwe')}
                  <span>{money(debt.amount - debt.paid)} TJS</span>
                </div>
              </div>
            );
          })}
        </div>
      </dialog>

      {open && (
        <div className="overlay" onClick={clickOutside}>
          <form
            className="modal small-modal"
            onSubmit={onSubmit}
          >
            <h2 className="modal-title">{t('addFolder')}</h2>
            <label>{t('folderName')} *</label>
            <input placeholder={t('folderName')} {...register('name')} />
            {formState.errors.name && <p className="field-error">{t('required')}</p>}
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

export default Folders;
