import { Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="w-full mt-20">
      {/* Newsletter Section */}
      <div className="bg-black rounded-[20px] mx-4 md:mx-20 max-w-[1240px] xl:mx-auto p-8 md:p-16 flex flex-col md:flex-row items-center justify-between gap-8 -mb-24 relative z-10">
        <h2 className="font-['Integral_CF'] text-white text-2xl md:text-[40px] md:leading-[45px] font-bold max-w-[551px] text-center md:text-left">
          STAY UPTO DATE ABOUT OUR LATEST OFFERS
        </h2>
        <div className="flex flex-col gap-4 w-full md:w-auto">
          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 text-black/40" />
            <input
              type="email"
              placeholder="Enter your email address"
              className="w-full md:w-[349px] bg-white rounded-full py-3 pl-14 pr-4 text-base placeholder:text-black/40"
            />
          </div>
          <button className="w-full md:w-[349px] bg-white text-black font-medium rounded-full py-3 px-4 text-base hover:bg-gray-100 transition-colors">
            Subscribe to Newsletter
          </button>
        </div>
      </div>

      {/* Main Footer */}
      <div className="bg-[#F0F0F0] pt-36 pb-12 px-4 md:px-20">
        <div className="max-w-[1240px] mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 md:gap-12 mb-12">
            {/* Brand Column */}
            <div className="col-span-2 md:col-span-1">
              <h3 className="font-['Integral_CF'] text-[28px] md:text-[33px] font-bold mb-6">
                SHOP.CO
              </h3>
              <p className="text-black/60 text-sm mb-6">
                We have clothes that suits your style and which you're proud to wear. From women to men.
              </p>
              <div className="flex gap-3">
                <a href="#" className="w-9 h-9 bg-white border border-black/10 rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors">
                  <svg className="w-4 h-4" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M20.207 6.983C19.788 7.169 19.346 7.286 18.88 7.356C19.3458 7.076 19.7183 6.634 19.8812 6.099C19.4389 6.355 18.9501 6.541 18.4146 6.657C17.9956 6.215 17.3904 5.936 16.7386 5.936C15.4815 5.936 14.4572 6.96 14.4572 8.217C14.4572 8.403 14.4805 8.566 14.5271 8.729C12.6415 8.636 10.9421 7.728 9.80141 6.331C9.61518 6.68 9.49878 7.053 9.49878 7.472C9.49878 8.263 9.89453 8.962 10.5231 9.381C10.1506 9.358 9.80141 9.264 9.4755 9.101V9.125C9.4755 10.242 10.267 11.173 11.3145 11.383C11.1283 11.429 10.9188 11.453 10.7093 11.453C10.5696 11.453 10.4067 11.429 10.267 11.406C10.5696 12.314 11.4077 12.989 12.4087 12.989C11.6172 13.594 10.6395 13.967 9.56862 13.967C9.38239 13.967 9.19616 13.967 9.0332 13.944C10.0575 14.595 11.2447 14.968 12.5483 14.968C16.7618 14.968 19.0665 11.476 19.0665 8.45C19.0665 8.357 19.0665 8.24 19.0665 8.147C19.5088 7.844 19.9045 7.449 20.2071 6.983Z" />
                  </svg>
                </a>
                <a href="#" className="w-9 h-9 bg-black rounded-full flex items-center justify-center hover:bg-gray-800 transition-colors">
                  <svg className="w-4 h-4 text-white" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M7.087 16.304V10.75H5.218V8.586H7.087V6.99C7.087 5.138 8.219 4.129 9.871 4.129C10.663 4.129 11.343 4.188 11.541 4.214V6.15H10.395C9.496 6.15 9.322 6.577 9.322 7.204V8.586H11.466L11.187 10.75H9.322V16.304H7.087Z" />
                  </svg>
                </a>
                <a href="#" className="w-9 h-9 bg-white border border-black/10 rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors">
                  <svg className="w-4 h-4" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M10 4.447C11.81 4.447 12.024 4.454 12.738 4.487C13.168 4.492 13.593 4.571 13.996 4.72C14.288 4.832 14.554 5.005 14.775 5.227C14.997 5.448 15.169 5.713 15.282 6.006C15.431 6.409 15.51 6.834 15.515 7.264C15.547 7.978 15.555 8.192 15.555 10.001C15.555 11.81 15.548 12.024 15.515 12.738C15.51 13.168 15.431 13.594 15.282 13.997C15.169 14.289 14.997 14.554 14.775 14.776C14.554 14.997 14.288 15.17 13.996 15.282C13.593 15.431 13.168 15.51 12.738 15.516C12.024 15.548 11.81 15.555 10 15.555C8.192 15.555 7.978 15.548 7.264 15.516C6.834 15.51 6.409 15.431 6.006 15.282C5.713 15.17 5.448 14.997 5.227 14.776C5.005 14.554 4.832 14.289 4.72 13.997C4.571 13.594 4.492 13.168 4.487 12.738C4.454 12.024 4.447 11.81 4.447 10.001C4.447 8.192 4.454 7.978 4.487 7.264C4.492 6.834 4.571 6.409 4.72 6.006C4.832 5.713 5.005 5.448 5.227 5.227C5.448 5.005 5.713 4.832 6.006 4.72C6.409 4.571 6.834 4.492 7.264 4.487C7.978 4.454 8.192 4.447 10 4.447ZM10 3.227C8.162 3.227 7.93 3.234 7.208 3.267C6.646 3.278 6.089 3.385 5.563 3.582C5.111 3.752 4.702 4.019 4.364 4.364C4.019 4.702 3.752 5.111 3.581 5.563C3.384 6.09 3.278 6.646 3.267 7.208C3.234 7.93 3.227 8.162 3.227 10C3.227 11.839 3.234 12.071 3.267 12.793C3.278 13.356 3.384 13.912 3.582 14.439C3.752 14.891 4.019 15.3 4.364 15.638C4.702 15.983 5.111 16.25 5.563 16.42C6.09 16.617 6.646 16.724 7.208 16.735C7.931 16.767 8.162 16.776 10 16.776C11.839 16.776 12.071 16.768 12.793 16.735C13.356 16.724 13.912 16.617 14.439 16.42C14.889 16.246 15.298 15.979 15.638 15.638C15.98 15.297 16.246 14.888 16.419 14.438C16.617 13.912 16.724 13.355 16.735 12.793C16.767 12.071 16.776 11.839 16.776 10C16.776 8.162 16.768 7.93 16.735 7.208C16.724 6.646 16.617 6.089 16.419 5.563C16.249 5.111 15.982 4.701 15.637 4.363C15.3 4.018 14.89 3.752 14.438 3.581C13.912 3.384 13.355 3.278 12.793 3.267C12.071 3.234 11.84 3.227 10 3.227Z" />
                    <path d="M10 6.523C9.314 6.523 8.642 6.727 8.07 7.11C7.497 7.492 7.051 8.035 6.788 8.671C6.525 9.307 6.456 10.006 6.59 10.681C6.725 11.356 7.056 11.975 7.542 12.462C8.029 12.948 8.649 13.28 9.324 13.414C9.998 13.548 10.698 13.479 11.333 13.216C11.969 12.953 12.512 12.507 12.895 11.935C13.277 11.363 13.481 10.69 13.481 10.002C13.481 9.08 13.114 8.195 12.458 7.542C11.81 6.89 10.925 6.523 10 6.523ZM10 12.26C9.556 12.26 9.119 12.128 8.748 11.88C8.376 11.632 8.087 11.279 7.916 10.866C7.745 10.454 7.7 10 7.788 9.562C7.875 9.124 8.09 8.721 8.405 8.405C8.721 8.09 9.124 7.875 9.562 7.787C10 7.7 10.454 7.745 10.866 7.916C11.279 8.087 11.632 8.376 11.88 8.748C12.128 9.119 12.26 9.556 12.26 10.002C12.26 10.601 12.022 11.175 11.599 11.599C11.175 12.022 10.601 12.26 10 12.26Z" />
                    <path d="M13.618 7.198C14.067 7.198 14.43 6.834 14.43 6.385C14.43 5.936 14.067 5.572 13.618 5.572C13.169 5.572 12.805 5.936 12.805 6.385C12.805 6.834 13.169 7.198 13.618 7.198Z" />
                  </svg>
                </a>
                <a href="#" className="w-9 h-9 bg-white border border-black/10 rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors">
                  <svg className="w-4 h-4" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" clipRule="evenodd" d="M10.607 3.227C7.016 3.227 4.127 6.116 4.127 9.706C4.127 12.568 5.99 14.998 8.555 15.862C8.879 15.916 8.987 15.727 8.987 15.538C8.987 15.376 8.987 14.971 8.987 14.431C7.178 14.836 6.8 13.567 6.8 13.567C6.503 12.811 6.071 12.622 6.071 12.622C5.477 12.217 6.125 12.217 6.125 12.217C6.773 12.271 7.124 12.892 7.124 12.892C7.691 13.891 8.636 13.594 9.014 13.432C9.068 13 9.23 12.73 9.419 12.568C7.988 12.406 6.476 11.839 6.476 9.355C6.476 8.653 6.719 8.059 7.151 7.627C7.097 7.465 6.854 6.818 7.205 5.9C7.205 5.9 7.745 5.738 8.987 6.575C9.5 6.44 10.067 6.359 10.607 6.359C11.147 6.359 11.714 6.44 12.227 6.575C13.469 5.738 14.009 5.9 14.009 5.9C14.36 6.791 14.144 7.438 14.063 7.627C14.468 8.086 14.738 8.653 14.738 9.355C14.738 11.839 13.226 12.379 11.768 12.541C12.011 12.73 12.2 13.135 12.2 13.729C12.2 14.593 12.2 15.295 12.2 15.511C12.2 15.673 12.308 15.889 12.659 15.835C15.224 14.998 17.087 12.568 17.087 9.706C17.087 6.116 14.198 3.227 10.607 3.227Z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Company */}
            <div>
              <h4 className="font-medium text-base tracking-[3px] uppercase mb-6">Company</h4>
              <ul className="space-y-4 text-black/60">
                <li><a href="#" className="hover:text-black transition-colors">About</a></li>
                <li><a href="#" className="hover:text-black transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-black transition-colors">Works</a></li>
                <li><a href="#" className="hover:text-black transition-colors">Career</a></li>
              </ul>
            </div>

            {/* Help */}
            <div>
              <h4 className="font-medium text-base tracking-[3px] uppercase mb-6">Help</h4>
              <ul className="space-y-4 text-black/60">
                <li><a href="#" className="hover:text-black transition-colors">Customer Support</a></li>
                <li><a href="#" className="hover:text-black transition-colors">Delivery Details</a></li>
                <li><a href="#" className="hover:text-black transition-colors">Terms & Conditions</a></li>
                <li><a href="#" className="hover:text-black transition-colors">Privacy Policy</a></li>
              </ul>
            </div>

            {/* FAQ */}
            <div>
              <h4 className="font-medium text-base tracking-[3px] uppercase mb-6">FAQ</h4>
              <ul className="space-y-4 text-black/60">
                <li><a href="#" className="hover:text-black transition-colors">Account</a></li>
                <li><a href="#" className="hover:text-black transition-colors">Manage Deliveries</a></li>
                <li><a href="#" className="hover:text-black transition-colors">Orders</a></li>
                <li><a href="#" className="hover:text-black transition-colors">Payments</a></li>
              </ul>
            </div>

            {/* Resources */}
            <div>
              <h4 className="font-medium text-base tracking-[3px] uppercase mb-6">Resources</h4>
              <ul className="space-y-4 text-black/60">
                <li><a href="#" className="hover:text-black transition-colors">Free eBooks</a></li>
                <li><a href="#" className="hover:text-black transition-colors">Development Tutorial</a></li>
                <li><a href="#" className="hover:text-black transition-colors">How to - Blog</a></li>
                <li><a href="#" className="hover:text-black transition-colors">Youtube Playlist</a></li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-black/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-black/60 text-sm">Shop.co © 2000-2023, All Rights Reserved</p>
            <div className="flex gap-3">
              <img src="https://api.builder.io/api/v1/image/assets/TEMP/visa-badge" alt="Visa" className="h-8 object-contain" onError={(e) => (e.currentTarget.style.display = 'none')} />
              <img src="https://api.builder.io/api/v1/image/assets/TEMP/mastercard-badge" alt="Mastercard" className="h-8 object-contain" onError={(e) => (e.currentTarget.style.display = 'none')} />
              <img src="https://api.builder.io/api/v1/image/assets/TEMP/paypal-badge" alt="PayPal" className="h-8 object-contain" onError={(e) => (e.currentTarget.style.display = 'none')} />
              <img src="https://api.builder.io/api/v1/image/assets/TEMP/applepay-badge" alt="Apple Pay" className="h-8 object-contain" onError={(e) => (e.currentTarget.style.display = 'none')} />
              <img src="https://api.builder.io/api/v1/image/assets/TEMP/googlepay-badge" alt="Google Pay" className="h-8 object-contain" onError={(e) => (e.currentTarget.style.display = 'none')} />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
