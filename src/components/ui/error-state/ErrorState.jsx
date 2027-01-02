import EmptyState from '../empty-state/EmptyState';
import Button from '../button/Button';
import Icon from '../icon/Icon';

export default function ErrorState({title = 'İçerikler yüklenemedi', description = 'Bir sorun oluştu. Tekrar deneyebilirsin.', onRetry}) {
    return <div role="alert"><EmptyState title={title} description={description} icon={<Icon name="alert" size={32}/>}>
        {onRetry && <Button variant="secondary" onClick={onRetry}>Tekrar dene</Button>}
    </EmptyState></div>;
}
