/**
 * Placeholder ad slot. Once AdSense is approved, replace the contents
 * with the <ins class="adsbygoogle"> snippet + the publisher/slot IDs
 * and load the AdSense script in app/layout.tsx.
 */
export default function AdSlot({ label = "Advertisement" }: { label?: string }) {
  return (
    <div className="my-8 flex h-24 w-full items-center justify-center rounded border border-dashed border-gray-300 bg-gray-50 text-xs uppercase tracking-wide text-gray-400">
      {label}
    </div>
  );
}
