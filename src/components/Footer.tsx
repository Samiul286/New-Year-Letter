const Footer = () => {
  return (
    <footer className="fixed bottom-4 left-4 z-50">
      <div className="bg-black/10 backdrop-blur-sm rounded-lg px-3 py-2 text-white/70 text-sm font-medium shadow-lg border border-white/10">
        <span className="flex items-center gap-2">
          Made with ❤️ by It'z Sami
          <span className="text-pink-300 font-bold italic text-xs bg-white/10 rounded-full w-5 h-5 flex items-center justify-center">S</span>
        </span>
      </div>
    </footer>
  );
};

export default Footer;