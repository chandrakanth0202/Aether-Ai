export default function Footer() {
  return (
    <footer className="text-center py-8 mt-20 border-t border-gray-800">
      <p className="text-gray-400 text-sm">
        © {new Date().getFullYear()} Aether AI. All Rights Reserved.
      </p>
    </footer>
  );
}
