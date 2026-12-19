import { money } from '../../api/requests';
import { useDebtTable } from '../../components/useDebtTable';

const Archive = () => {
  const {
    t,
    search,
    contact,
    folder,
    contacts,
    folders,
    list,
    isPending,
    searchText,
    changeContact,
    changeFolder,
    removeDebt,
    debtInfo,
  } = useDebtTable(true);

  return (
    <div className="page">
      <h1>{t('archive')}</h1>

      {isPending ? (
        <h3 className="center">{t('loading')}</h3>
      ) : (
        <div className="card">
          <div className="search">
            <input
              placeholder={t('search')}
              value={search}
              onChange={searchText}
            />
          </div>

          <div className="filters">
            <select value={contact} onChange={changeContact}>
              <option value="">{t('allContacts')}</option>
              {contacts.map((person) => (
                <option key={person.id} value={person.id}>
                  {person.name}
                </option>
              ))}
            </select>
            <select value={folder} onChange={changeFolder}>
              <option value="">{t('allFolders')}</option>
              {folders.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name}
                </option>
              ))}
            </select>
          </div>

          <table>
            <thead>
              <tr>
                <th>{t('fullName')}</th>
                <th>{t('amount')}</th>
                <th>{t('progress')}</th>
                <th>{t('description')}</th>
                <th>{t('actions')}</th>
              </tr>
            </thead>
            <tbody>
              {list.map((debt) => {
                const { owedToMe, percent, details } = debtInfo(debt);
                return (
                  <tr key={debt.id}>
                    <td>
                      <div className="person">
                        <div>
                          <h4>
                            {debt.contact_name}{' '}
                            <span className="badge">{t('closed')}</span>
                          </h4>
                          <p className="muted">
                            {details}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td>
                      <h4 className={owedToMe ? 'green-text' : 'red-text'}>
                        {owedToMe ? '+' : '-'}
                        {money(debt.amount - debt.paid)} <small>TJS</small>
                      </h4>
                        <p className="muted">
                          {t('total')}: {money(debt.amount)}
                        </p>
                    </td>
                    <td>
                      <div className="progress-top">
                        <span className="muted">
                          {money(debt.paid)} / {money(debt.amount)}
                        </span>
                        <span className={owedToMe ? 'green-text' : 'red-text'}>
                          {percent}
                        </span>
                      </div>
                      <div className="progress">
                        <div
                          className={owedToMe ? 'fill-green' : 'fill-red'}
                          style={{ width: percent }}
                        />
                      </div>
                    </td>
                    <td className="muted">{debt.description}</td>
                    <td>
                      <div className="actions">

                        <button
                          className="small danger"
                          onClick={() => removeDebt(debt.id)}
                        >
                          {t('delete')}
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {list.length === 0 && <p className="center muted">{t('empty')}</p>}
        </div>
      )}
    </div>
  );
};

export default Archive;
