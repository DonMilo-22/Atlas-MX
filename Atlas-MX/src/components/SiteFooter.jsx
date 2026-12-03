import React from 'react';

/** Pie de página con la firma del proyecto; el nombre abre la tarjeta del autor. */
export default function SiteFooter({ onOpenAuthor }) {
  return (
    <footer className="site-footer">
      <p>
        Desarrollada por{' '}
        <button type="button" className="site-footer-author" onClick={onOpenAuthor} aria-haspopup="dialog">Milo</button>
        {' '}<span aria-hidden="true">x</span><span className="sr-only">y</span>{' '}
        <span className="site-footer-team">LTMA-5</span>
      </p>
    </footer>
  );
}
