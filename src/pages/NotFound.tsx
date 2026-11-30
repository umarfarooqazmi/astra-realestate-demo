import { Link } from 'react-router-dom';
import { site } from '../config/site.config';
import Seo from '../components/Seo';

export default function NotFound() {
  return (
    <section className="container-site flex min-h-[80vh] flex-col items-start justify-center pt-[var(--nav-h)]">
      <Seo title="404" />
      <p className="font-display text-[7rem] leading-none text-teal/20">404</p>
      <h1 className="t-h1 mt-4 max-w-2xl">{site.notFound.title}</h1>
      <Link to="/" className="btn-dark mt-10">{site.notFound.cta}</Link>
    </section>
  );
}
