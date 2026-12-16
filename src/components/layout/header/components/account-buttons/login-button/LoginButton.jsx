import Button from '@/components/ui/button/Button';

export default function LoginButton({onClick}) {
    return (
        <Button href="/login" variant="ghost" onClick={onClick}>
            Giriş Yap
        </Button>
    );
}
