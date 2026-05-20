import React from "react";
import Link from "next/link";
import { Moon, MessageCircle, Globe, Camera, Video, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground pt-20 pb-10">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-6 group">
              <div className="bg-white p-2 rounded-xl text-primary">
                <Moon className="w-5 h-5 fill-current" />
              </div>
              <span className="text-xl font-bold tracking-tight">Light of Islam</span>
            </Link>
            <p className="text-primary-foreground/60 leading-relaxed mb-8">
              Dedicated to nurturing strong Islamic belief (Tauheed), boosting Imaan, and guiding Muslims of all ages on their journey to Allah.
            </p>
            <div className="flex items-center gap-4">
              <Link href="#" className="p-2 bg-white/10 rounded-lg hover:bg-white/20 transition-colors">
                <MessageCircle className="w-5 h-5" />
              </Link>
              <Link href="#" className="p-2 bg-white/10 rounded-lg hover:bg-white/20 transition-colors">
                <Globe className="w-5 h-5" />
              </Link>
              <Link href="#" className="p-2 bg-white/10 rounded-lg hover:bg-white/20 transition-colors">
                <Camera className="w-5 h-5" />
              </Link>
              <Link href="#" className="p-2 bg-white/10 rounded-lg hover:bg-white/20 transition-colors">
                <Video className="w-5 h-5" />
              </Link>
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-bold mb-6">Features</h4>
            <ul className="flex flex-col gap-4 text-primary-foreground/60">
              <li><Link href="/quran" className="hover:text-white transition-colors">Noble Quran</Link></li>
              <li><Link href="/prayer-times" className="hover:text-white transition-colors">Prayer Times</Link></li>
              <li><Link href="/ilm" className="hover:text-white transition-colors">Ilm Hub</Link></li>
              <li><Link href="/sisters-corner" className="hover:text-white transition-colors">Sisters' Corner</Link></li>
              <li><Link href="/tasbeeh" className="hover:text-white transition-colors">Tasbeeh Counter</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-bold mb-6">Company</h4>
            <ul className="flex flex-col gap-4 text-primary-foreground/60">
              <li><Link href="#about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="#careers" className="hover:text-white transition-colors">Careers</Link></li>
              <li><Link href="#blog" className="hover:text-white transition-colors">Blog</Link></li>
              <li><Link href="#contact" className="hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-bold mb-6">Subscribe</h4>
            <p className="text-sm text-primary-foreground/60 mb-6">
              Get weekly Islamic reminders and updates delivered to your inbox.
            </p>
            <form className="flex flex-col gap-3">
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-primary-foreground/40" />
                <input
                  type="email"
                  placeholder="Your email address"
                  className="w-full bg-white/10 border border-white/20 rounded-xl py-3 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </div>
              <button className="bg-accent text-accent-foreground font-bold py-3 rounded-xl hover:opacity-90 transition-opacity">
                Subscribe
              </button>
            </form>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-6 text-sm text-primary-foreground/40">
          <div className="font-amiri text-lg">جَزَاكُمُ ٱللَّٰهُ خَيْرًا</div>
          <p>&copy; {new Date().getFullYear()} Light of Islam. All Rights Reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
