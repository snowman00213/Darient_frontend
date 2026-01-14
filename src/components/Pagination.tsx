type Props = {
  page: number;
  pageSize: number;
  total: number;
  onChange: (nextPage: number) => void;
};

export default function Pagination({ page, pageSize, total, onChange }: Props) {
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const canPrev = page > 1;
  const canNext = page < totalPages;

  return (
    <div className="pager">
      <button
        className="btn"
        disabled={!canPrev}
        onClick={() => onChange(page - 1)}
      >
        Prev
      </button>
      <div className="pager-info">
        Page <b>{page}</b> / {totalPages} (Total: {total})
      </div>
      <button
        className="btn"
        disabled={!canNext}
        onClick={() => onChange(page + 1)}
      >
        Next
      </button>
    </div>
  );
}
