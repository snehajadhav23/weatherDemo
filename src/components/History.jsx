const History = ({ history, onSelect, onClear }) => {
  if (!history?.length) return null;

  return (
    <div className="history">
      <div className="history-header">
        <h3 className="history-title">Search History</h3>
        <button
          type="button"
          className="history-clear"
          onClick={onClear}
          aria-label="Clear history"
        >
          Clear
        </button>
      </div>
      <ul className="history-list">
        {history.map((item, index) => (
          <li key={`${item}-${index}`}>
            <button
              type="button"
              className="history-item"
              onClick={() => onSelect(item)}
            >
              {item}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default History;
