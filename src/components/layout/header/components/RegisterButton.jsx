import Button from '@/components/ui/button/Button';

export default function RegisterButton({onClick}) {
    return (
        <Button variant="primary" onClick={onClick}>
            Kayıt Ol
        </Button>
    );
}
