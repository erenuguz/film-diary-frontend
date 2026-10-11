import Button from '@/components/ui/button/Button';

export default function LoginButton({onClick}) {
    return (
        <Button variant="ghost" onClick={onClick}>
            Giriş Yap
        </Button>
    );
}
