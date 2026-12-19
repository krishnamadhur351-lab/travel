export default function RefundCancellationPage() {
  return (
    <div className="pt-16">
      <div className="bg-[#0f4c5c] py-12 text-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <h1 className="text-3xl font-bold">Refund &amp; Cancellation Policy</h1>
        </div>
      </div>
      <div className="mx-auto max-w-4xl space-y-4 px-4 py-12 text-sm leading-relaxed text-gray-700 sm:px-6">
        <p>
          <strong>15+ Days Before Departure:</strong> Full refund minus nominal
          processing &amp; non-refundable airline/visa charges.
        </p>
        <p>
          <strong>7 – 14 Days Before Departure:</strong> 50% of the total
          package cost is refundable, or 100% credit toward a rescheduled date.
        </p>
        <p>
          <strong>Less than 7 Days:</strong> Bookings are non-refundable due to
          confirmed hotel and transport commitments.
        </p>
      </div>
    </div>
  );
}
