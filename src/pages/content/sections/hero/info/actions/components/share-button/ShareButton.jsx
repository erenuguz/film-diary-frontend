import {useState} from 'react';
import Button from '@/components/ui/button/Button';

export default function ShareButton() {
    const [status, setStatus] = useState('');

    async function copyLink() {
        try {
            await navigator.clipboard.writeText(window.location.href);
            setStatus('Bağlantı kopyalandı.');
        } catch {
            setStatus('Bağlantıyı adres çubuğundan kopyalayabilirsin.');
        }
    }

    return (
        <>
            <Button size="small" variant="secondary" className="content-actions__icon"
                aria-label="Bağlantıyı kopyala" onClick={copyLink}>
                <span aria-hidden="true">↗</span>
            </Button>
            {status && <span role="status" className="content-actions__feedback">{status}</span>}
        </>
    );
}
