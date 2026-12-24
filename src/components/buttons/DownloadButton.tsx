import Button from './Button';


type Size = 'sm' | 'md' | 'lg';

function DownloadButton({ size = 'lg', className = '' }: { size?: Size; className?: string }) {
  return (
    <Button to="/download" size={size} className={className}>
      Download for Android
    </Button>
  );
}

export default DownloadButton;
