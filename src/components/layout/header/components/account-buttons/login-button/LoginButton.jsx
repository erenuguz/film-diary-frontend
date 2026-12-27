import Button from '@/components/ui/button/Button';

export default function LoginButton({onClick}) {
    return (
        <Button
            type="button"
            className="login-popover-trigger"
            popoverTarget="header-login-popover"
            onClick={onClick}
        >
            Giriş Yap
        </Button>
    );
}
