import { Button } from '@/components/ui/Button';

export default function NotFound() {
  return (
    <div className="container-brike flex min-h-[70vh] flex-col justify-end py-24">
      <p className="text-micro text-gray-500">404</p>
      <h1 className="text-display mt-4 max-w-[12ch] text-gray-900">This page doesn&apos;t exist.</h1>
      <p className="text-lead mt-6 max-w-md text-gray-700">
        The link may be old. The work, the prices, and a new website are still here.
      </p>
      <div className="mt-10 flex flex-col gap-3 sm:flex-row">
        <Button href="/">Back home</Button>
        <Button href="/build" variant="outline">
          Design my site
        </Button>
      </div>
    </div>
  );
}
