import { Link } from "react-router-dom";

const NotFoundPage = () => (
  <main className="section-spacing">
    <div className="content-container text-center">
      <p className="text-sm uppercase tracking-[0.25em] text-blue-500 dark:text-blue-300">404</p>
      <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
        Page not found
      </h1>
      <p className="mx-auto mt-4 max-w-lg text-sm text-slate-600 dark:text-slate-300">
        The page you requested does not exist. Return to the homepage to continue exploring Gangstech.
      </p>
      <Link
        to="/"
        className="mt-8 inline-flex rounded-full bg-gradient-to-r from-blue-500 to-purple-500 px-7 py-3 text-sm font-semibold text-white transition hover:brightness-110"
      >
        Back to Home
      </Link>
    </div>
  </main>
);

export default NotFoundPage;
