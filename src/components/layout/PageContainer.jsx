// Shared background, padding and width for every signed-in page.
export default function PageContainer({ children }) {
  return (
    <div className="min-h-full bg-[#f7faf8] px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
      <div className="mx-auto max-w-7xl">{children}</div>
    </div>
  );
}
