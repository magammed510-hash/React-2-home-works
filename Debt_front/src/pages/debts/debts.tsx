import { money } from '../../api/requests';
import { useDebtTable, debtDates } from '../../components/useDebtTable';
import { useCards } from '../../components/useCards';
import { usePayment } from '../../components/usePayment';
import { apiErrorMessage } from '../../api/api';

const Debts = () => {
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
  } = useDebtTable(false);
  const totals = useCards();
  const { name, dialog, balance, pay, openPay, closePay, cancelPay, savePay } = usePayment();

  return (
    <div className="page">
      <h1>{t('debts')}</h1>
      {totals && (
        <div className="cards">
          <div className="card stat">
            <div className="stat-text">
              <p>{t('netTotal')}</p>
              <h3 className="orange-text">
                {money(totals.owesMe - totals.iOwe)} <small>TJS</small>
              </h3>
            </div>
          </div>
          <div className="card stat">
            <div className="stat-text">
              <p>{t('owesMe')}</p>
              <h3 className="green-text">
                {money(totals.owesMe)} <small>TJS</small>
              </h3>
            </div>
          </div>
          <div className="card stat">
            <div className="stat-text">
              <p>{t('iOwe')}</p>
              <h3 className="red-text">
                {money(totals.iOwe)} <small>TJS</small>
              </h3>
            </div>
          </div>
        </div>
      )}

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
                <th>{t('dueDate')}</th>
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
                    <td className="muted">{debtDates(debt)}</td>
                    <td>
                      <div className="actions">
                        <button className="small" onClick={() => openPay(debt)}>
                          {t('pay')}
                        </button>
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
      <dialog
        className="payment-dialog"
        ref={dialog}
        aria-label={t('pay')}
        onCancel={cancelPay}
      >
        <form className="modal small-modal" onSubmit={savePay}>
          <h2 className="modal-title">
            {t('pay')} · {name}
          </h2>

          <label htmlFor="pay-amount">{t('payAsk')}</label>
          <input
            id="pay-amount"
            name="amount"
            type="number"
            min="0.01"
            step="0.01"
            max={balance}
            required
            autoFocus
          />

          <label htmlFor="pay-date">{t('paymentDate')}</label>
          <input
            id="pay-date"
            name="date"
            type="date"

            required
          />

          <label htmlFor="pay-note">{t('description')}</label>
          <textarea
            id="pay-note"
            name="note"
            maxLength={500}
            placeholder={t('enterDescription')}
          />
          {pay.isError && (
            <p className="field-error">{apiErrorMessage(pay.error)}</p>
          )}
          <div className="modal-actions">
            <button
              type="button"
              className="link"
              disabled={pay.isPending}
              onClick={closePay}
            >
              {t('cancel')}
            </button>
            <button className="btn" disabled={pay.isPending}>
              {t('pay')}
            </button>
          </div>
        </form>
      </dialog>
    </div>
  );
};

export default Debts;
