import Button from '@/components/ui/button/Button';

export default function RegisterButton({onClick}) {
    return (
        <Button href="/register" variant="primary" onClick={onClick}>
            Kayıt Ol
        </Button>
    );
}
