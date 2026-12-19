import { Link, NavLink, Navigate, Outlet } from 'react-router-dom';
import { getUser } from '../api/requests';
import { apiErrorMessage } from '../api/api';
import { useDebtModal } from './useDebtModal';
import './layout.css';

const menu = ['dashboard', 'debts', 'archive', 'contacts', 'folders', 'users'];

const Layout = () => {
  const user = getUser();
  const {
    t,
    dialog,
    contacts,
    folders,
    register,
    errors,
    direction,
    mutation,
    openBorrow,
    openLend,
    selectBorrow,
    selectLend,
    onClose,
    clickOutside,
    onSubmit,
  } = useDebtModal(!!user);

  if (!user) return <Navigate to="/login" />;

  return (
    <div className="layout">
      <aside className="sidebar">

        <p className="brand">ADL 5:8</p>
        <nav>
          {menu.map((item) => (
            <NavLink key={item} to={`/${item}`} className="nav">
              {t(item)}
            </NavLink>
          ))}
        </nav>
        <Link to="/profile" className="me">
          <span className="avatar">{user.username[0]}</span>
          <span>
            {user.username}
          </span>
        </Link>
      </aside>

      <main className="main">
        <header className="header">
          <Link to="/profile" className="avatar big">
            {user.username[0]}
          </Link>
        </header>

        <Outlet />

        <div className="fab">
          <button className="fab-label" onClick={openBorrow}>
            {t('iOwe')}
          </button>
          <button className="fab-label" onClick={openLend}>
            {t('owesMe')}
          </button>
          <button className="fab-plus" onClick={openLend}>
            {t('addDebt')}
          </button>
        </div>
        <dialog ref={dialog} className="payment-dialog debt-dialog" onClick={clickOutside}>
          <form
            className="modal"
            onSubmit={onSubmit}
          >
            <h2 className="modal-title">
              {t('addDebt')}
            </h2>

            <label>{t('personName')} *</label>
            <input list="people" placeholder={t('typeName')} {...register('name')} />
            <datalist id="people">
              {contacts.map((contact) => (
                <option key={contact.id} value={contact.name} />
              ))}
            </datalist>
            {errors.name && <p className="field-error">{t(errors.name.message)}</p>}

            <div className="row">
              <div className="col">
                <label>{t('amount')} *</label>
                <input
                  type="number"
                  placeholder={t('enterAmount')}
                  {...register('amount')}
                />
                {errors.amount && <p className="field-error">{t('badAmount')}</p>}
              </div>
              <div className="col">
                <label>{t('type')} *</label>
                <div className="switch">
                  <button
                    type="button"
                    className={direction === 'i_owe_them' ? 'on red' : 'red'}
                    onClick={selectBorrow}
                  >
                    {t('iOwe')}
                  </button>
                  <button
                    type="button"
                    className={direction === 'they_owe_me' ? 'on green' : 'green'}
                    onClick={selectLend}
                  >
                    {t('owesMe')}
                  </button>
                </div>
              </div>
            </div>

            <label>{t('folder')}</label>
            <select {...register('folder')}>
              <option value="">{t('none')}</option>
              {folders.map((folder) => (
                <option key={folder.id} value={folder.id}>
                  {folder.name}
                </option>
              ))}
            </select>

            <label>{t('dueDate')}</label>
            <input type="date" {...register('date')} />

            <label>{t('description')}</label>
            <textarea
              placeholder={t('enterDescription')}
              {...register('description')}
            />

            {mutation.isError && (
              <p className="field-error">{apiErrorMessage(mutation.error)}</p>
            )}

            <div className="modal-actions">
              <button type="button" className="link" onClick={onClose}>
                {t('cancel')}
              </button>
              <button type="submit" className="btn" disabled={mutation.isPending}>
                {mutation.isPending ? t('loading') : t('save')}
              </button>
            </div>
          </form>
        </dialog>
      </main>
    </div>
  );
};

export default Layout;
