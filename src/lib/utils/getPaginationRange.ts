export type PaginationItem = number | 'left-ellipsis' | 'right-ellipsis'

export function getPaginationRange(
  totalPages: number,
  currentPage: number,
  siblingCount = 1,
): PaginationItem[] {
  if (totalPages <= 1) return [1]

  const totalPageNumbers = siblingCount * 2 + 5

  if (totalPages <= totalPageNumbers) {
    return Array.from({ length: totalPages }, (_, i) => i + 1)
  }

  const leftSiblingIndex = Math.max(currentPage - siblingCount, 2)
  const rightSiblingIndex = Math.min(currentPage + siblingCount, totalPages - 1)

  const shouldShowLeftEllipsis = leftSiblingIndex > 2
  const shouldShowRightEllipsis = rightSiblingIndex < totalPages - 1

  if (!shouldShowLeftEllipsis && shouldShowRightEllipsis) {
    const leftItemCount = 3 + 2 * siblingCount
    const leftRange = Array.from({ length: leftItemCount }, (_, i) => i + 1)
    return [...leftRange, 'right-ellipsis', totalPages]
  }

  if (shouldShowLeftEllipsis && !shouldShowRightEllipsis) {
    const rightItemCount = 3 + 2 * siblingCount
    const start = totalPages - rightItemCount + 1
    const rightRange = Array.from(
      { length: rightItemCount },
      (_, i) => start + i,
    )
    return [1, 'left-ellipsis', ...rightRange]
  }

  return [
    1,
    'left-ellipsis',
    ...Array.from(
      { length: rightSiblingIndex - leftSiblingIndex + 1 },
      (_, i) => leftSiblingIndex + i,
    ),
    'right-ellipsis',
    totalPages,
  ]
}
