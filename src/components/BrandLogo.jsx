/**
 * Reusable Codevera brand emblem and wordmark
 */
export default function BrandLogo({ href = '#home', onClick }) {
  return (
    <a className="brand" href={href} onClick={onClick}>
      <span className="brand-symbol"><span /></span>
      <span>codevera<span className="brand-dot">.</span></span>
    </a>
  )
}
