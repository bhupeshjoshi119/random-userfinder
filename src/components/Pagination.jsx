import './Pagination.css'

function Pagination({ pagination, onPageChange, loading }) {
  if (!pagination) return null

  const { currentPage, totalPages, hasPreviousPage, hasNextPage } = pagination

  return (
    <div className="pagination">
      <button
        className="pagination-btn"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={!hasPreviousPage || loading}
      >
        ← Previous
      </button>

      <div className="pagination-info">
        <span className="page-number">
          Page <strong>{currentPage}</strong> of <strong>{totalPages}</strong>
        </span>
      </div>

      <button
        className="pagination-btn"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={!hasNextPage || loading}
      >
        Next →
      </button>
    </div>
  )
}

export default Pagination
