export default function PageTitle({
  children
}) {
  return (
    <h1 className="text-xl font-bold text-slate-800">
      {children}
    </h1>
  );
}