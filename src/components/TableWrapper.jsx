import TableNavigation from './TableNavigation';

export default function TableWrapper({ title, caption, actions, children }) {
  return (
    <div className="c-table c-table--select-all">
      <header className="c-table__header">
        <h3 className="c-table__title">{title}</h3>
        <div className="c-table__actions">{actions}</div>
        <TableNavigation caption={caption} />
      </header>

      {children}

      <footer className="c-table__footer">
        <TableNavigation caption={caption} />
      </footer>
    </div>
  );
}
