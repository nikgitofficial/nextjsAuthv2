export default function Footer() {
  return (
    <footer className="w-full bg-white shadow-inner mt-10">
      <div className="max-w-6xl mx-auto px-4 py-6 flex flex-col md:flex-row justify-between items-center text-gray-600 text-sm">
        <p>© {new Date().getFullYear()} NikNotes. All rights reserved.</p>
        <div className="flex gap-4 mt-2 md:mt-0">
          <a href="privacy" className="hover:text-gray-800 transition">Privacy</a>
          <a href="terms" className="hover:text-gray-800 transition">Terms</a>
          <a href="contact" className="hover:text-gray-800 transition">Contact</a>
        </div>
      </div>
    </footer>
  );
}
