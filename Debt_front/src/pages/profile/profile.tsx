import { Link } from 'react-router-dom';
import './profile.css';
import { useProfile } from './useProfile';

const Profile = () => {
  const {
    t,
    i18n,
    user,
    dark,
    langs,
    changeTheme,
    changeLang,
    exitAccount,
  } = useProfile();

  return (
    <div className="page">
      <h1>{t('profile')}</h1>

      <div className="card profile-top">
        <span className="avatar huge">{user.username[0]}</span>
        <h3>{user.username}</h3>
        <p className="muted">{user.business_name}</p>
      </div>

      <Link to="/users" className="card profile-link">
        <div>
          <h4>{t('users')}</h4>
          <p className="muted">{t('manageUsers')}</p>
        </div>
      </Link>

      <Link to="/contacts" className="card profile-link">
        <div>
          <h4>{t('contacts')}</h4>
          <p className="muted">{t('viewContacts')}</p>
        </div>
      </Link>

      <div className="card">
        <h4 className="card-title">{t('settings')}</h4>
        <div className="setting">
          {t('darkMode')}
          <button className={dark ? 'toggle on' : 'toggle'} onClick={changeTheme} />
        </div>
        <div className="setting">
          {t('language')}
        </div>
        <div className="langs">
          {langs.map((lang) => (
            <button
              key={lang.code}
              className={i18n.language === lang.code ? 'lang on' : 'lang'}
              onClick={() => changeLang(lang.code)}
            >
              {lang.label}
            </button>
          ))}
        </div>
      </div>

      <button className="logout" onClick={exitAccount}>
        {t('logout')}
      </button>
    </div>
  );
};

export default Profile;
