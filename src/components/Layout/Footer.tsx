
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-card border-t py-6 mt-auto">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-center md:text-right">
            <p className="text-sm text-muted-foreground">
              &copy; {new Date().getFullYear()} نظام تحليل الأعمال. جميع الحقوق محفوظة.
            </p>
          </div>
          
          <div className="text-center md:text-left">
            <p className="text-sm text-muted-foreground flex items-center justify-center md:justify-start gap-1">
              تم التطوير بواسطة{' '}
              <Link 
                to="https://kawaser.net" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-primary hover:underline inline-flex items-center"
              >
                KAWASER <Heart className="h-3 w-3 mx-1 text-red-500" /> للبرمجة والتسويق الرقمي والتدريب
              </Link>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
