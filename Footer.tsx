'use client';

import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-xl font-bold text-white mb-4">
              Native<span className="text-orange-600">Brothers</span>
            </h3>
            <p className="text-sm">
              Celebrating heritage through authentic, quality clothing that honors tradition. 
            </p>
          </div>

          {/* Shop */}
          <div>
            <h4 className="text-white font-bold mb-4">Shop</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/shop? category=all" className="hover:text-white transition">
                  All Products
                </Link>
              </li>
              <li>
                <Link href="/shop?category=tops" className="hover:text-white transition">
                  Tops
                </Link>
              </li>
              <li>
                <Link href="/shop? category=bottoms" className="hover:text-white transition">
                  Bottoms
                </Link>
              </li>
              <li>
                <Link href="/shop?category=outerwear" className="hover:text-white transition">
                  Outerwear
                </Link>
              </li>
            </ul>
          </div>

          {/* Help */}
          <div>
            <h4 className="text-white font-bold mb-4">Help</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/contact" className="hover:text-white transition">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/shipping" className="hover:text-white transition">
                  Shipping Info
                </Link>
              </li>
              <li>
                <Link href="/returns" className="hover: text-white transition">
                  Returns
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-white transition">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-white font-bold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/privacy" className="hover:text-white transition">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-white transition">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/cookies" className="hover:text-white transition">
                  Cookie Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm mb-4 md:mb-0">
            &copy; {currentYear} Native Brothers. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-gray-400 hover:text-white transition">
              <span className="sr-only">Facebook</span>
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12. 073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition">
              <span className="sr-only">Instagram</span>
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0C8.74 0 8.333. 015 7.053.072 5.775.132 4.905.333 4.117. 6c-. 588. 147-1.079.355-1.623.923-. 568. 568-.776 1.035-.923 1.623-.266.788-.467 1.658-.527 2.936C. 039 8.333.024 8.74 0 12c0 3.26.015 3.667.072 4.947.06 1.277.261 2.148.528 2.936.147.588. 355 1.079.923 1.623.568.569 1.035.776 1.623. 923.788. 266 1.658.467 2.936.527C8.333 23.961 8.74 23.976 12 23.976s3.667-. 015 4.947-.072c1.277-.06 2.148-.261 2.936-.528.588-.147 1.079-.355 1.623-.923.569-.568.776-1.035.923-1.623.266-.788.467-1.658.527-2.936.048-1.28.063-1.687.063-4.947s-.015-3.667-.072-4.947c-.06-1.277-.261-2.148-.528-2.936-.147-.588-.355-1.079-.923-1.623-.568-.568-1.035-.776-1.623-.923-.788-.266-1.658-.467-2.936-.527C15.667. 039 15.26.024 12 . 024zm0 2.163c3.204 0 3.584.012 4.85.07 1.17.054 1.805.244 2.227.414.562.217.96.477 1.382.896.419.42.679.819.896 1.381.17.422.36 1.057.413 2.227.058 1.266.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.054 1.17-.244 1.805-.414 2.227-.217.562-.477.96-.896 1.382-.42.419-.819.679-1.381.896-. 422.17-1.057.36-2.227.413-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-1.17-.054-1.805-. 244-2.227-.414-. 562-.217-.96-.477-1.382-.896-.419-. 42-.679-. 819-.896-1.381-. 17-.422-.36-1.057-.413-2.227-. 058-1.266-.07-1.646-.07-4.85s.012-3.584.07-4.85c. 054-1.17.244-1.805.414-2.227.217-.562.477-. 96.896-1.382.42-. 419.819-.679 1.381-.896.422-.17 1.057-.36 2.227-.413 1.266-. 058 1.646-.07 4.85-.07l-. 003-. 002z" />
              </svg>
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition">
              <span className="sr-only">Twitter</span>
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8. 29 20c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-7.104 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012. 8 9.713v. 052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}