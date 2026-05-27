export default function LoadingScreen() {
  return (
    <div className="neo-bg grid min-h-screen place-items-center text-[#111111]">
      <div className="glass rounded-lg p-6 text-center">
        <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-2 border-mint border-t-transparent" />
        <p className="text-sm font-semibold text-white/72">Loading your learning space...</p>
      </div>
    </div>
  );
}
