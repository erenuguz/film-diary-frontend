import {useState} from 'react';

export default function FallbackImage({src, fallback, ...props}) {
    const [failedSrc, setFailedSrc] = useState(null);

    return !src || src === failedSrc
        ? fallback
        : <img key={src} {...props} src={src} onError={() => setFailedSrc(src)} />;
}
