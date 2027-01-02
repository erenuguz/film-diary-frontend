import {useState} from 'react';
import Icon from '../icon/Icon';

export default function FallbackImage({src, fallback, kind = 'film', onError, ...props}) {
    const [failedSrc, setFailedSrc] = useState(null);

    return !src || src === failedSrc
        ? (fallback ?? <span className={props.className} role={props.alt ? 'img' : undefined} aria-label={props.alt || undefined} style={{display: 'grid', placeItems: 'center', aspectRatio: '2 / 3', background: 'var(--color-surface-raised)'}}><Icon name={kind} size={32}/></span>)
        : <img key={src} {...props} src={src} onError={event => { setFailedSrc(src); onError?.(event); }} />;
}
