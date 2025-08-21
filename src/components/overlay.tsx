function Overlay({ showOverlay }: { showOverlay: boolean }) {
  return (
    <div
      className={`fixed top-0 left-0 w-full h-[200vh] bg-slate-700 z-50 ease-in-out transition-transform duration-700 ${
        showOverlay ? "translate-y-0" : "translate-y-full"
      }`}
    ></div>
  );
}

export default Overlay;
