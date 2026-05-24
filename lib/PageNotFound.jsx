import { useLocation } from 'react-router-dom';


export default function PageNotFound() {
  const location = useLocation();
  const pageName = location.pathname.substring(1);

  return (


    <div className="min-h-screen flex items-center justify-center p-6 bg-slate-50">
      <div className="max-w-md w-full">
        <div className="text-center space-y-6">
          {/* 404 Error Code */}
          <div className="space-y-2">
            <h1 className="text-7xl font-light text-slate-300">404</h1>
            <div className="h-0.5 w-16 bg-slate-200 mx-auto" />
          </div>

          {/* Main Message */}
          <div className="space-y-3">
            <h2 className="text-2xl font-medium text-slate-800">Page Not Found</h2>
            <p className="text-slate-600 leading-relaxed">
              The page <span className="font-medium text-slate-700">"{pageName}"</span> could not be found in this application.
            </p>
          </div>

          {/* Admin Note (disabled: missing auth/query deps) */}


          {/* Back to home */}
          <div className="pt-4">
            <a
              href="/#home"
              className="inline-flex items-center justify-center px-5 py-3 rounded-lg bg-slate-900 text-white hover:bg-slate-800 transition"
            >
              Go back Home
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

