interface ErrorBannerProps {
  message: string;
  onRetry?: () => void;
}

export function ErrorBanner({ message, onRetry }: ErrorBannerProps) {
  return (
    <div className="banner banner-error" role="alert">
      <div>
        <strong>Nie udało się pobrać danych.</strong>
        <p>{message}</p>
      </div>
      {onRetry ? (
        <button className="secondary-btn" onClick={onRetry}>
          Spróbuj ponownie
        </button>
      ) : null}
    </div>
  );
}
