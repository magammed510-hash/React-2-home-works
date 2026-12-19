import './users.css';
import { useUsers } from './useUsers';

const Users = () => {
  const { t, search, list, isPending, searchText } = useUsers();

  if (isPending) return <h3 className="center">{t('loading')}</h3>;

  return (
    <div className="page">
      <h1>{t('users')}</h1>

      <div className="card">
        <div className="search">
          <input
            placeholder={t('search')}
            value={search}
            onChange={searchText}
          />
        </div>

        <ul className="user-list">
          {list.map((user) => (
            <li key={user.id}>
              <span className="avatar" aria-hidden="true">{user.username.charAt(0).toUpperCase()}</span>
              <div>
                <strong>{user.username}</strong>
                <small className="muted">{user.business_name}</small>
              </div>
              <span className="badge green">{t('active')}</span>
            </li>
          ))}
        </ul>
        {list.length === 0 && <p className="center muted">{t('empty')}</p>}
      </div>
    </div>
  );
};

export default Users;
