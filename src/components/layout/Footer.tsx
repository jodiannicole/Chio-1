import { Instagram, Facebook, Twitter, Heart } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-gray-900 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <span className="text-2xl font-bold tracking-tight text-white mb-4 block">
              CHIO<span className="text-amber-500 font-light"> | tu espacio ideal</span>
            </span>
            <p className="text-gray-400 text-sm max-w-sm mb-6">
              Creemos que cada espacio cuenta una historia. Encuentra los mejores muebles y accesorios de decoración para hacer de tu hogar un lugar único.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-amber-500 transition-colors">
                <span className="sr-only">Instagram</span>
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-amber-500 transition-colors">
                <span className="sr-only">Facebook</span>
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-amber-500 transition-colors">
                <span className="sr-only">Twitter</span>
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="text-sm font-semibold text-white tracking-wider uppercase mb-4">Ayuda</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-sm text-gray-400 hover:text-white transition-colors">Envíos y devoluciones</a></li>
              <li><a href="#" className="text-sm text-gray-400 hover:text-white transition-colors">Preguntas frecuentes</a></li>
              <li><a href="#" className="text-sm text-gray-400 hover:text-white transition-colors">Contacto</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white tracking-wider uppercase mb-4">Legal</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-sm text-gray-400 hover:text-white transition-colors">Términos del servicio</a></li>
              <li><a href="#" className="text-sm text-gray-400 hover:text-white transition-colors">Política de privacidad</a></li>
            </ul>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-gray-500">
            &copy; {new Date().getFullYear()} CHIO Productos. Todos los derechos reservados.
          </p>
          <div className="mt-4 md:mt-0 flex items-center text-sm text-gray-500">
            Hecho con <Heart className="h-4 w-4 mx-1 text-red-500" /> para amantes del diseño.
          </div>
        </div>
      </div>
    </footer>
  );
}
