const base = (size, props) => ({
  width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor',
  strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true, ...props,
})
const make = (paths) => function Icon({ size = 20, ...p }) { return <svg {...base(size, p)}>{paths}</svg> }

export const Music = make(<><path d="M9 18V5l11-2v13" /><circle cx="6" cy="18" r="3" /><circle cx="17" cy="16" r="3" /></>)
export const Mute = make(<><path d="M11 5 6 9H3v6h3l5 4z" /><path d="m16 9 6 6m0-6-6 6" /></>)
export const Calendar = make(<><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M8 3v4m8-4v4M3 10h18" /></>)
export const Clock = make(<><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>)
export const Pin = make(<><path d="M12 21s7-6.2 7-11.5a7 7 0 0 0-14 0C5 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></>)
export const Arrow = make(<path d="M5 12h14m-6-6 6 6-6 6" />)
export const Back = make(<path d="M19 12H5m6-6-6 6 6 6" />)
export const Close = make(<path d="M6 6l12 12M18 6 6 18" />)
export const Heart = make(<path d="M12 20S3.5 14.7 3.5 9A4.7 4.7 0 0 1 12 6.2 4.7 4.7 0 0 1 20.500 9c0 5.7-8.500 11-8.500 11z" />)

/* ceremony icons */
export const ceremony = {
  tilak: make(<><path d="M4 14h16c-1 4-4 6-8 6s-7-2-8-6z" /><path d="M12 3c2.500 3 3 5 0 7.500C9 8 9.500 6 12 3z" /></>),
  rings: make(<><circle cx="9" cy="15" r="6" /><circle cx="15" cy="15" r="6" /><path d="m7.500 5 1.500-2 1.500 2L9 7z" /></>),
  haldi: make(<><circle cx="12" cy="12" r="3" /><path d="M12 3c2 2 2 4 0 6-2-2-2-4 0-6zm0 12c2 2 2 4 0 6-2-2-2-4 0-6zM3 12c2-2 4-2 6 0-2 2-4 2-6 0zm12 0c2-2 4-2 6 0-2 2-4 2-6 0z" /><path d="m5.600 5.600 3 3m6.800 6.800 3 3m0-12.800-3 3m-6.800 6.800-3 3" /></>),
  wedding: make(<><path d="M12 3c4 4 5 7 3 10-.500-2-1.500-3-3-4-1.500 1-2.500 2-3 4-2-3-1-6 3-10z" /><path d="M5 16h14l-2 5H7zM3 16h18" /></>),
  reception: make(<><path d="M4 4h6l-.500 5a2.500 2.500 0 0 1-5 0zM7 11.500V20m-3 0h6M14 4h6l-.500 5a2.500 2.500 0 0 1-5 0zm3 7.500V20m-3 0h6" /></>),
}
